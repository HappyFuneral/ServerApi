# 1. Build the application
FROM maven:3.9.4-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# 2. Final image with docker CLI
FROM eclipse-temurin:21-jdk

# Install Docker CLI (Ubuntu-based)
RUN apt-get update && \
    apt-get install -y docker.io docker-compose-plugin && \
    rm -rf /var/lib/apt/lists/*

# (opcionálisan ellenőrzés)

WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar

ENV TZ=Europe/Budapest
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
