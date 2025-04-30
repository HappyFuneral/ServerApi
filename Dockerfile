# Build stage
FROM maven:3.9.4-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Final image
FROM eclipse-temurin:21-jdk

# Telepítsük a Docker CLI-t és a Compose plugint a hivatalos Docker repositoryból
# Ez telepíti a docker.io-t
RUN apt-get update && \
    apt-get install -y docker.io && \
    curl -SL https://github.com/docker/compose/releases/latest/download/docker-compose-linux-x86_64 -o /usr/local/bin/docker-compose && \
    chmod +x /usr/local/bin/docker-compose

# (opcionális: ellenőrzés)
RUN docker --version && docker compose version

WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar

ENV TZ=Europe/Budapest
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
