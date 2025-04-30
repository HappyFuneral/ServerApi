# 1. Build the application
FROM maven:3.9.4-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# 2. Create the final image
FROM eclipse-temurin:21-jdk
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
RUN apt install snap && snap install docker

# Set timezone and permissions
ENV TZ=Europe/Budapest
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
