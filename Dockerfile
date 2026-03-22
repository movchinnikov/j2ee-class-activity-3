# Stage 1: Build with Maven
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Run with WildFly
FROM quay.io/wildfly/wildfly:33.0.2.Final-jdk21

# Copy the WAR file from the build stage
COPY --from=build /app/target/employee-system.war /opt/jboss/wildfly/standalone/deployments/

# Expose the default WildFly port
EXPOSE 8080

# Start WildFly
CMD ["/opt/jboss/wildfly/bin/standalone.sh", "-b", "0.0.0.0"]
