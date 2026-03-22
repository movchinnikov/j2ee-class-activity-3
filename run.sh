#!/bin/bash

# Start Docker containers (build happens inside Docker)
echo "Starting Docker containers (building inside Docker)..."
docker-compose up --build -d

echo "Application is starting at http://localhost:8080/employee-system/"
echo "To view logs, run: docker-compose logs -f"
