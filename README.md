# IT Helpdesk & SLA Ticket Management

Separate full-stack project for employee technical complaints and support-ticket management.

## Stack

- Java 21, Spring Boot, Spring Web, Spring Data JPA, Hibernate
- PostgreSQL
- JavaScript, React, Vite

## Run locally

1. Start PostgreSQL: `docker compose up -d postgres`
2. Start the API from `backend`: `mvn spring-boot:run`
3. Start the frontend from `frontend`: `npm install && npm run dev`

The API runs on `http://localhost:8080` and the frontend on `http://localhost:5173`.

## Initial API

- `GET /api/health`
- `GET /api/tickets`
- `GET /api/tickets/{id}`
- `POST /api/tickets`
- `PUT /api/tickets/{id}`
- `DELETE /api/tickets/{id}`

## Current implementation notes

- Java 21 LTS is the required backend runtime.
- The backend datasource is configured for local MySQL through `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` environment variables. No credentials are committed.
- The React UI uses Axios, React Router, and Tailwind CSS. It supports the implemented ticket CRUD APIs, search, status filtering, sorting, ticket creation, editing, and deletion.
- The backend currently does not expose login, registration, user listing, role management, assignment, reports, or analytics APIs. The frontend does not fake those capabilities.
- `assigned_agent` and `first_response_at` are displayed/edited only where the existing ticket API supports their persistence. A dedicated agent-assignment API is still required for safe user selection.

## Local setup

1. Create the `helpdesk` schema in the local MySQL server.
2. Set database variables without committing them:

   ```powershell
   $env:DB_URL="jdbc:mysql://localhost:3306/helpdesk?serverTimezone=UTC&useSSL=false&allowPublicKeyRetrieval=true"
   $env:DB_USERNAME="<local-mysql-user>"
   $env:DB_PASSWORD="<local-mysql-password>"
   ```

3. Start the backend from `backend`:

   ```powershell
   mvn clean verify
   mvn spring-boot:run
   ```

4. Start the frontend from `frontend`:

   ```powershell
   npm install
   npm run dev
   ```

5. Open `http://localhost:5173`. The backend health endpoint is `http://localhost:8080/api/health`.
