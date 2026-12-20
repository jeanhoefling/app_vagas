package com.jean.app_vagas.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.jean.app_vagas.entity.User;

public interface UsersRepository extends JpaRepository <User, Integer> {

    Optional<User> findByKeycloakId(UUID keycloakId);
    @Modifying
    @Query(value = "INSERT INTO users (keycloak_id) VALUES (:keycloakId) ON CONFLICT (keycloak_id) DO NOTHING",
        nativeQuery = true)
    void inserirSeNaoExiste(@Param("keycloakId") UUID keycloakId);
}
