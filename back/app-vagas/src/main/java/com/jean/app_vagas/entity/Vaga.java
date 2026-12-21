package com.jean.app_vagas.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import com.jean.app_vagas.enums.Modalidade;
import com.jean.app_vagas.enums.Nivel;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Entity
@Table(name = "vagas")
public class Vaga {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "link", nullable = false, unique = true)
    private String link;

    @Column(name = "ativo", nullable = false)
    private Boolean ativo = true;

    @Column(name = "titulo")
    private String titulo;
    
    @Column(name = "empresa")
    private String empresa;

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "modalidades", columnDefinition = "text[]")
    @Enumerated(EnumType.STRING)
    private Modalidade[] modalidade;

    @Column(name = "nivel")
    @Enumerated(EnumType.STRING)
    private Nivel nivel;

    @Column(name = "carga_horaria")
    private Integer cargaHoraria;

    @Column(name = "data_fim")
    private LocalDate dataFim;

    @Column(name = "valor", precision = 10, scale = 2)
    private BigDecimal valor;

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "tecnologias", columnDefinition = "text[]")
    private String[] tecnologias;
}
