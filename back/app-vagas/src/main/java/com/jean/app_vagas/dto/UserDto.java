package com.jean.app_vagas.dto;

import java.util.Map;
import java.util.UUID;

import com.jean.app_vagas.entity.User;

public record UserDto(
    Integer id,
    UUID keycloakId,
    String curriculo,
    String[] tecnologias,
    Map<String, Object> preferencias
) {
    public static UserDto from(User u) {
        return new UserDto(u.getId(), u.getKeycloakId(), u.getCurriculo(),
                           u.getTecnologias(), u.getPreferencias());
    }
}