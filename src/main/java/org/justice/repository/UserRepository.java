package org.justice.repository;

import org.justice.model.User;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@AutoConfiguration
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}