package com.jean.app_vagas.repository;


import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.jean.app_vagas.entity.Vaga;

public interface VagasRepository extends 
    JpaRepository <Vaga, Integer>,
    JpaSpecificationExecutor<Vaga> {
    
    Optional<Vaga> findByLink(String link);
}
