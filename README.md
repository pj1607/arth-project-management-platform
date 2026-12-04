# ARTH Project Management Platform

A full-stack project management application inspired by tools like Jira and Trello. ARTH helps users manage projects, collaborate with team members, assign tasks, and track project progress.

## Features

- User registration and login with JWT authentication
- Secure password hashing
- Create, view, update, and delete projects
- Add and remove project members
- Create, assign, update, and delete tasks
- Task status, priority, and due-date management
- Task search, filtering, and pagination
- Role-based permission control (PBAC)
- Dashboard with project and task statistics
- Protected frontend routes
- API documentation with Swagger
- Docker-based deployment

## Technology Stack

**Frontend**
- React.js
- JavaScript
- Vite

**Backend**
- Python
- FastAPI
- SQLAlchemy
- Alembic
- JWT Authentication
- Pytest

**Database and Deployment**
- PostgreSQL
- Docker
- Docker Compose
- Nginx

## Project Structure

```text
arth-project-management-platform/
├── backend/
│   ├── app/
│   ├── alembic/
│   ├── tests/
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
└── README.md
```

## Run with Docker

### Prerequisites
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pj1607/arth-project-management-platform.git
cd arth-project-management-platform
```

### 2. Start the application

```bash
docker compose up --build
```

Docker Compose starts the PostgreSQL database, FastAPI backend, and React frontend. Database migrations run automatically when the backend starts.

### 3. Open the application

| Service | URL |
|---|---|
| Frontend | http://localhost:8080 |
| Backend API | http://localhost:8000 |
| Swagger API Docs | http://localhost:8000/docs |
| Health Check | http://localhost:8000/health |

### 4. Stop the application

```bash
docker compose down
```

To remove the Docker database volume as well:

```bash
docker compose down -v
```

**Warning:** The `-v` option deletes the database data stored in the Docker volume.

## Run Backend Tests

From the backend directory, install dependencies and run:

```bash
python -m pytest -v
```

## Database Migrations

Run migrations from the backend directory:

```bash
alembic upgrade head
```

## API Documentation

Interactive API documentation is available through Swagger UI:

http://localhost:8000/docs

## License

This project was developed as a project management platform implementation.