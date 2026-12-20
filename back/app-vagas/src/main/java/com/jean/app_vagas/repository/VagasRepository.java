package com.jean.app_vagas.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jean.app_vagas.entity.Vaga;

public interface VagasRepository extends JpaRepository <Vaga, Integer> {
    
    
}
