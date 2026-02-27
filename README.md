# Caputlog Server

Caputlog Server is a Node.js application that connects to Elasticsearch to provide search and autocomplete functionality via RESTful APIs. It is containerized with Docker and supports secure connections using environment variables. It uses the ElasticSearchAPIConnector to connect with the elasticsearch instance.

---

## Features

- **Search API**: Perform search queries against Elasticsearch.
- **Autocomplete API**: Fetch autocomplete suggestions from Elasticsearch.
- **Health Check**: Verify the server's health status.
- **Environment Configurations**: Use `.env` for managing environment-specific configurations.

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (Node Package Manager)
- **Docker** (if you want to containerize the app)
- **Elasticsearch** (running locally or on a remote server)

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://git.als.lbl.gov/accelerator-controls/hlc/caputlog-server.git
cd caputlog-server
```
### 2. Run locally or run with docker

### Locally
This will run the nodejs server as localhost:3001 locally.
```bash
npm start
```
### With Docker
```bash
docker compose up
```