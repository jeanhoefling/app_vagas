package com.jean.app_vagas.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jean.app_vagas.entity.User;

public interface UsersRepository extends JpaRepository <User, Integer> {

    
}
