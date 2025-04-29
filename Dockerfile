# 1. Build the application
FROM maven:3.9.4-eclipse-temurin-17 AS builder
WORKDIR /app
COPY backend/pom.xml .
COPY backend/src ./src
RUN mvn clean package -DskipTests

# 2. Create the final image
FROM eclipse-temurin:17-jdk
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar

# Set timezone and permissions
ENV TZ=Europe/Budapest
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
