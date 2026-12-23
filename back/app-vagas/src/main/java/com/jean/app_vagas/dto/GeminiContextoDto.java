package com.jean.app_vagas.dto;

import java.util.Map;

public record GeminiContextoDto (
    String curriculo,
    String[] tecnologias,
    Map<String, Object> preferencias,
    VagaFiltroDto filtros
) {}
