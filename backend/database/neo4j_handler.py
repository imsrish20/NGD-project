from neo4j import GraphDatabase
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import Config

class Neo4jHandler:
    def __init__(self):
        try:
            self.driver = GraphDatabase.driver(
                Config.NEO4J_URI,
                auth=(Config.NEO4J_USER, Config.NEO4J_PASSWORD)
            )
            self._init_sample_data()
            print("✓ Neo4j connected successfully")
        except Exception as e:
            print(f"✗ Neo4j connection failed: {e}")
            self.driver = None

    def _init_sample_data(self):
        if not self.driver:
            return

        with self.driver.session() as session:
            count = session.run("MATCH (n) RETURN count(n) as count").single()["count"]
            if count == 0:
                session.run("""
                    CREATE (p1:Patient {id: 'patient_001', name: 'John Smith', age: 45})
                    CREATE (p2:Patient {id: 'patient_002', name: 'Emily Johnson', age: 32})
                    CREATE (p3:Patient {id: 'patient_003', name: 'Robert Williams', age: 58})
                    CREATE (p4:Patient {id: 'patient_004', name: 'Maria Garcia', age: 28})

                    CREATE (d1:Disease {name: 'Hypertension', category: 'Cardiovascular'})
                    CREATE (d2:Disease {name: 'Diabetes Type 2', category: 'Endocrine'})
                    CREATE (d3:Disease {name: 'Asthma', category: 'Respiratory'})
                    CREATE (d4:Disease {name: 'Heart Disease', category: 'Cardiovascular'})
                    CREATE (d5:Disease {name: 'High Cholesterol', category: 'Cardiovascular'})

                    CREATE (t1:Treatment {name: 'ACE Inhibitors', type: 'Medication'})
                    CREATE (t2:Treatment {name: 'Metformin', type: 'Medication'})
                    CREATE (t3:Treatment {name: 'Inhaled Corticosteroids', type: 'Medication'})
                    CREATE (t4:Treatment {name: 'Beta Blockers', type: 'Medication'})
                    CREATE (t5:Treatment {name: 'Statins', type: 'Medication'})
                    CREATE (t6:Treatment {name: 'Lifestyle Changes', type: 'Non-pharmacological'})

                    CREATE (p1)-[:DIAGNOSED_WITH]->(d1)
                    CREATE (p1)-[:DIAGNOSED_WITH]->(d2)
                    CREATE (p2)-[:DIAGNOSED_WITH]->(d3)
                    CREATE (p3)-[:DIAGNOSED_WITH]->(d4)
                    CREATE (p3)-[:DIAGNOSED_WITH]->(d5)

                    CREATE (d1)-[:TREATED_WITH]->(t1)
                    CREATE (d1)-[:TREATED_WITH]->(t6)
                    CREATE (d2)-[:TREATED_WITH]->(t2)
                    CREATE (d2)-[:TREATED_WITH]->(t6)
                    CREATE (d3)-[:TREATED_WITH]->(t3)
                    CREATE (d4)-[:TREATED_WITH]->(t4)
                    CREATE (d4)-[:TREATED_WITH]->(t6)
                    CREATE (d5)-[:TREATED_WITH]->(t5)
                    CREATE (d5)-[:TREATED_WITH]->(t6)

                    CREATE (p1)-[:RECEIVING_TREATMENT]->(t1)
                    CREATE (p1)-[:RECEIVING_TREATMENT]->(t2)
                    CREATE (p2)-[:RECEIVING_TREATMENT]->(t3)
                    CREATE (p3)-[:RECEIVING_TREATMENT]->(t4)
                    CREATE (p3)-[:RECEIVING_TREATMENT]->(t5)
                """)

    def get_treatment_recommendations(self, patient_id):
        if not self.driver:
            return []

        with self.driver.session() as session:
            result = session.run("""
                MATCH (p:Patient {id: $patient_id})-[:DIAGNOSED_WITH]->(d:Disease)
                MATCH (d)-[:TREATED_WITH]->(t:Treatment)
                WHERE NOT (p)-[:RECEIVING_TREATMENT]->(t)
                RETURN DISTINCT t.name as treatment, t.type as type,
                       d.name as disease, COUNT(d) as relevance
                ORDER BY relevance DESC
                LIMIT 5
            """, patient_id=patient_id)

            recommendations = []
            for record in result:
                recommendations.append({
                    'treatment': record['treatment'],
                    'type': record['type'],
                    'disease': record['disease'],
                    'confidence': min(95, 60 + (record['relevance'] * 15))
                })
            return recommendations

    def get_similar_patients(self, patient_id):
        if not self.driver:
            return []

        with self.driver.session() as session:
            result = session.run("""
                MATCH (p1:Patient {id: $patient_id})-[:DIAGNOSED_WITH]->(d:Disease)
                      <-[:DIAGNOSED_WITH]-(p2:Patient)
                WHERE p1 <> p2
                WITH p2, COUNT(DISTINCT d) as common_diseases
                MATCH (p2)-[:DIAGNOSED_WITH]->(d2:Disease)
                RETURN p2.id as patient_id, p2.name as patient_name,
                       p2.age as age, common_diseases,
                       COLLECT(DISTINCT d2.name) as diseases
                ORDER BY common_diseases DESC
                LIMIT 5
            """, patient_id=patient_id)

            similar = []
            for record in result:
                similar.append({
                    'patient_id': record['patient_id'],
                    'patient_name': record['patient_name'],
                    'age': record['age'],
                    'common_diseases': record['common_diseases'],
                    'all_diseases': record['diseases']
                })
            return similar

    def get_disease_network(self, patient_id):
        if not self.driver:
            return {}

        with self.driver.session() as session:
            result = session.run("""
                MATCH (p:Patient {id: $patient_id})-[:DIAGNOSED_WITH]->(d:Disease)
                MATCH (d)-[:TREATED_WITH]->(t:Treatment)
                RETURN p.name as patient_name,
                       COLLECT(DISTINCT d.name) as diseases,
                       COLLECT(DISTINCT t.name) as treatments
            """, patient_id=patient_id)

            record = result.single()
            if record:
                return {
                    'patient_name': record['patient_name'],
                    'diseases': record['diseases'],
                    'treatments': record['treatments']
                }
            return {}

    def add_patient_diagnosis(self, patient_id, disease_name, category):
        if not self.driver:
            return False

        with self.driver.session() as session:
            session.run("""
                MERGE (p:Patient {id: $patient_id})
                MERGE (d:Disease {name: $disease_name})
                ON CREATE SET d.category = $category
                MERGE (p)-[:DIAGNOSED_WITH]->(d)
            """, patient_id=patient_id, disease_name=disease_name, category=category)
            return True

    def add_treatment_to_patient(self, patient_id, treatment_name, treatment_type):
        if not self.driver:
            return False

        with self.driver.session() as session:
            session.run("""
                MERGE (p:Patient {id: $patient_id})
                MERGE (t:Treatment {name: $treatment_name})
                ON CREATE SET t.type = $treatment_type
                MERGE (p)-[:RECEIVING_TREATMENT]->(t)
            """, patient_id=patient_id, treatment_name=treatment_name,
                treatment_type=treatment_type)
            return True

    def get_all_patients_graph(self):
        if not self.driver:
            return []

        with self.driver.session() as session:
            result = session.run("""
                MATCH (p:Patient)-[:DIAGNOSED_WITH]->(d:Disease)
                RETURN p.id as patient_id, p.name as patient_name,
                       COLLECT(d.name) as diseases
                ORDER BY p.name
            """)

            patients = []
            for record in result:
                patients.append({
                    'patient_id': record['patient_id'],
                    'patient_name': record['patient_name'],
                    'diseases': record['diseases']
                })
            return patients

    def is_connected(self):
        try:
            if self.driver:
                self.driver.verify_connectivity()
                return True
            return False
        except:
            return False

    def close(self):
        if self.driver:
            self.driver.close()
