package com.jean.app_vagas.dto;

import java.util.List;

public record RespostaGeminiDto(
    List<VagaGeminiDto> vagas
) {}