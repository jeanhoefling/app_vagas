package com.jean.app_vagas.entity;

import java.util.UUID;
import java.util.Map;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "keycloak_id", nullable = false, unique = true) 
    private UUID keycloakId;

    @Column(name = "curriculo")
    private String curriculo;

    // Trocar por uma tabela de tecnologias e usar FK futuramente
    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "tecnologias", columnDefinition = "text[]")
    private String[] tecnologias;

    @Column(name = "preferencias")
    @JdbcTypeCode(SqlTypes.JSON)
    private Map<String, Object> preferencias;
}