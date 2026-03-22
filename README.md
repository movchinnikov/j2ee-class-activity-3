# Employee Management System - Class Activity 3

A Jakarta EE 11 based web application for managing employees, containerized with WildFly.

## Features
- **RESTful API**: Full CRUD operations for employees.
- **Web UI**: Modern dashboard and forms (Bootstrap/AJAX).
- **Database**: H2 in-memory (automatic schema generation).
- **Dockerized**: Easy deployment with Docker and WildFly.

## Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Maven](https://maven.apache.org/) (for local building)
- [Postman](https://www.postman.com/) (for API testing)

## How to Run
Use the provided `run.sh` script to build and start the application:

```bash
chmod +x run.sh
./run.sh
```

The application will be available at:
**[http://localhost:8080/employee-system/](http://localhost:8080/employee-system/)**

## Testing with Postman
1. Import the `Employees.postman_collection.json` file into Postman.
2. Ensure the container is running.
3. Execute the requests in the collection to verify the API.
4. Take screenshots of successful responses as required by the assignment.

## Tech Stack
- **Jakarta EE 11** (JAX-RS, CDI, JPA, Hibernate)
- **WildFly 33** (Application Server)
- **H2** (In-memory database)
- **Bootstrap 5 & JavaScript (Fetch API)** (Frontend)
