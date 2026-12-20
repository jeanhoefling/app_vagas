package com.jean.app_vagas.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jean.app_vagas.entity.UserVaga;
import com.jean.app_vagas.entity.UserVagaId;

public interface UsersVagasRepository extends JpaRepository <UserVaga, UserVagaId> {
    
}
