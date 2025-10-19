# 🏥 Healthcare Patient Management System

A full-stack healthcare management application demonstrating **polyglot persistence** using 4 NoSQL databases with Python integration.

## 🎯 Project Overview

This NoSQL database integration project showcases:
- **MongoDB** - Flexible patient records storage
- **Redis** - Ultra-fast caching and session management
- **Cassandra** - Time-series medical analytics
- **Neo4j** - Graph-based treatment recommendations

## 🛠️ Technology Stack

### Backend
- Python 3.8+ with Flask
- pymongo, redis-py, cassandra-driver, neo4j

### Frontend
- React 18 with TypeScript
- Vite + Tailwind CSS
- Lucide React icons

## 🚀 Quick Start

### Prerequisites
- MongoDB, Redis, Cassandra, Neo4j running
- Python 3.8+, Node.js 18+

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

### Frontend Setup
```bash
npm install
npm run dev
```

Visit: http://localhost:5173

## 📚 Features

- ✅ Real-time patient record management
- ✅ Intelligent treatment recommendations
- ✅ Medical event analytics and tracking
- ✅ Fast Redis caching layer
- ✅ Graph-based similar patient analysis
- ✅ Modern responsive UI

## 📖 Documentation

See [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) for complete documentation including:
- Problem statement and architecture
- Database roles and integration details
- API endpoints and code examples
- Installation and setup instructions

## 🎓 Academic Project

**Course:** NoSQL Database Systems
**Submission Date:** October 15, 2025
**Objective:** Demonstrate integration of 4+ NoSQL databases with Python

## 📄 License

This is an academic project for educational purposes.
