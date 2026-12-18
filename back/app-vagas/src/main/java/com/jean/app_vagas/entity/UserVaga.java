package com.jean.app_vagas.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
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
@Table(name = "users_vagas")
public class UserVaga {
    @EmbeddedId
    private UserVagaId id = new UserVagaId();

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("vagaId")
    @JoinColumn(name = "vaga_id")
    private Vaga vaga;

    
    @Column(name = "data_encontrada", nullable = false)
    private LocalDate dataEncontrada;

    @Column(name = "oculta", nullable = false)
    private Boolean oculta = false;

}
