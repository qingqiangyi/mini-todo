# mini-todo

A small full-stack Todo project for learning and demo use.

Frontend: React + Vite
Backend: Spring Boot + MyBatis + MySQL
Architecture: frontend-backend separation

## Project Summary

This project currently supports:
- Add todo
- List todos
- Toggle todo completion
- Delete todo
- Frontend filter (all / active / completed)
- Todo counters (total / done / active)
- Clear completed todos (frontend deletes completed items one by one)

Data source is MySQL. Frontend calls backend APIs via `fetch`.

## Tech Stack

### Frontend
- React 19
- Vite 8
- JavaScript (ES modules)
- CSS

### Backend
- Java 17
- Spring Boot 3
- Maven
- MyBatis
- MySQL 8

## Implemented Features

### Frontend
- Load todos from backend (`GET /todos`)
- Create todo (`POST /todos`)
- Toggle todo (`PUT /todos/{id}/toggle`)
- Delete todo (`DELETE /todos/{id}`)
- Filter: all / active / completed
- Counters: total / done / active
- Clear completed

### Backend
- Layered structure: controller / service / mapper
- MyBatis XML SQL mapping
- 4 Todo APIs
- Basic CORS support for frontend dev port

## Directory Structure

```text
mini-todo/
|-- src/                                # React source
|   |-- App.jsx
|   |-- App.css
|   `-- main.jsx
|-- public/                             # Frontend static assets
|-- backend/                            # Java backend
|   |-- pom.xml
|   |-- sql/
|   |   `-- todo.sql                    # DB init script
|   `-- src/main/
|       |-- java/com/minitodo/backend/
|       |   |-- controller/
|       |   |   `-- TodoController.java
|       |   |-- service/
|       |   |   |-- TodoService.java
|       |   |   `-- impl/TodoServiceImpl.java
|       |   |-- mapper/
|       |   |   `-- TodoMapper.java
|       |   |-- model/
|       |   |   |-- Todo.java
|       |   |   `-- TodoCreateRequest.java
|       |   `-- MiniTodoBackendApplication.java
|       `-- resources/
|           |-- application.yml
|           `-- mapper/TodoMapper.xml
|-- package.json
`-- README.md
```

## Requirements

- Node.js 18+
- JDK 17+
- Maven 3.9+
- MySQL 8+

## Database Initialization

1. Start local MySQL service.
2. Run SQL script:
   - `backend/sql/todo.sql`
3. Check DB config in:
   - `backend/src/main/resources/application.yml`
   - Make sure `url`, `username`, `password` match your local setup.

## Run Backend

From `backend` directory:

```bash
mvn spring-boot:run
```

Backend default port: `8080`

## Run Frontend

From project root:

```bash
npm install
npm run dev
```

Frontend dev server default port: `5173`

## API List

Base URL: `http://localhost:8080`

1. `GET /todos`
- Desc: list all todos
- Request body: none
- Response: `200` + `Todo[]`

2. `POST /todos`
- Desc: create a todo
- Request body:

```json
{
  "title": "learn spring boot"
}
```

- Response: `201` + created `Todo`

3. `PUT /todos/{id}/toggle`
- Desc: toggle completion status
- Request body: none
- Response: `200` + updated `Todo`

4. `DELETE /todos/{id}`
- Desc: delete a todo
- Request body: none
- Response: `204` no content

### Todo Model Example

```json
{
  "id": 1,
  "title": "Finish backend v1",
  "completed": false,
  "createdAt": "2026-03-19T17:25:20",
  "updatedAt": "2026-03-19T17:25:20"
}
```

## Quick Integration Check

1. Check backend API first:
   - `GET http://localhost:8080/todos`
2. Open frontend page and verify initial list loads.
3. Create / toggle / delete from UI.
4. Refresh page to confirm data persistence in MySQL.

## Notes

- This is a learning-oriented project, with simple and readable code first.
- No auth, paging, advanced error handling, or automated tests yet.