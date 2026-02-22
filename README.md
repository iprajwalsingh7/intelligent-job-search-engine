# Intelligent Job Search Engine

![Java](https://img.shields.io/badge/Java-11-orange.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.7-brightgreen.svg)
![Elasticsearch](https://img.shields.io/badge/Elasticsearch-7.17-blue.svg)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED.svg)

An enterprise-grade, microservice-based application that separates transactional data ingestion from high-performance read-optimized search querying. 

## Features

- **Microservice Architecture**: Separates concerns between data management and discovery.
- **Data Synchronization**: Synchronizes source-of-truth data from a relational database (MySQL) to a NoSQL search index (Elasticsearch).
- **Advanced Full-Text Search**: Leverages Elasticsearch to provide blazing-fast, relevant search results across multiple fields (e.g., job titles and descriptions) rather than relying on slow SQL `LIKE` queries.
- **Dockerized Infrastructure**: Rapid local development using Docker Compose for infrastructure dependencies.
- **Frontend UI Integration**: Includes a responsive HTML/JS/CSS frontend to visually interact with the backend APIs.

## Architecture

1. **`job-management-service`** (Ingestion Engine - Port `9091`)
   - Manages CRUD operations for Jobs.
   - Connected to **MySQL** (Source of Truth).
   - Automatically indexes incoming data to Elasticsearch.

2. **`job-search-service`** (Discovery Engine - Port `9092`)
   - Receives all search traffic, keeping load off the primary transactional database.
   - Connected solely to **Elasticsearch**.
   - Utilizes `NativeSearchQueryBuilder` for complex `multi-match` queries.

## Getting Started

### Prerequisites
- JDK 11
- Maven
- Docker Desktop

### Installation & Execution

1. **Start the Infrastructure (MySQL & Elasticsearch)**:
   ```bash
   docker-compose up -d
   ```

2. **Build the Microservices**:
   ```bash
   mvn clean compile
   ```

3. **Run the Services**:
   - Start `job-management-service` (Runs on `http://localhost:9091`)
   - Start `job-search-service` (Runs on `http://localhost:9092`)

4. **Access the Application**:
   - Open `frontend/index.html` in any modern web browser to interact with the project.

## API Endpoints

### Ingestion Service
- `POST /api/jobs`: Create a new job listing and sync it to Elasticsearch.
- `GET /api/jobs`: Retrieve all jobs from the primary database.

### Search Service
- `GET /api/search/jobs?keyword={query}`: Search for jobs using Elasticsearch.
