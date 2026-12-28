/*package com.jean.app_vagas.service;

import java.time.Duration;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.jean.app_vagas.dto.GeminiContextoDto;
import com.jean.app_vagas.dto.RespostaGeminiDto;
import com.jean.app_vagas.dto.VagaGeminiDto;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
public class GeminiService {
    
    private final ObjectMapper objectMapper;
    private final String model;
    private final RestClient client;

    public GeminiService (ObjectMapper objectMapper,
        @Value("${gemini.api-key}") String apiKey,
        @Value("${gemini.model}") String model
    ) {
        this.objectMapper = objectMapper;
        this.model = model;

        var factory = new JdkClientHttpRequestFactory();
        factory.setReadTimeout(Duration.ofMinutes(2));

        this.client = RestClient.builder()
            .baseUrl("https://generativelanguage.googleapis.com/v1beta")
            .defaultHeader("x-goog-api-key", apiKey)
            .requestFactory(factory)
            .build();
    }

    public List<VagaGeminiDto> buscarVagas (GeminiContextoDto contexto) {

        String prompt = """
            Hoje é %s. Pesquise na web vagas abertas para o perfil abaixo.
            Só inclua vagas que você encontrou na pesquisa, com o link real.
            O que você não souber, deixe null. Não invente.

            Perfil: %s""".formatted(LocalDate.now(), objectMapper.writeValueAsString(contexto));

        var corpo = Map.of(
            "contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))),
            "tools", List.of(Map.of("googleSearch", Map.of())),     // liga a busca
            "generationConfig", Map.of("responseFormat", Map.of("text", Map.of(
                "mimeType", "APPLICATION_JSON",                     // força JSON
                "schema", schema()))));

        JsonNode resposta = client.post()
            .uri("/models/{model}:generateContent", model)
            .body(corpo)
            .retrieve()
            .body(JsonNode.class);

        JsonNode candidato = resposta.path("candidates").path(0);

        if (candidato.path("groundingMetadata").isMissingNode()) {
            throw new IllegalStateException("O Gemini respondeu sem pesquisar na web");
        }

        var json = new StringBuilder();
        for (JsonNode parte : candidato.path("content").path("parts")) {
            json.append(parte.path("text").asString(""));
        }

        return objectMapper.readValue(json.toString(), RespostaGeminiDto.class).vagas();
    }

    // Descreve para o Gemini o formato dos records do passo 2
    private Map<String, Object> schema() {
        var texto = Map.of("type", "string");
        var textoOuNull = Map.of("type", List.of("string", "null"));

        var vaga = Map.of(
            "type", "object",
            "properties", Map.of(
                "link", texto,
                "titulo", texto,
                "empresa", textoOuNull,
                "modalidades", Map.of("type", "array", "items",
                    Map.of("type", "string", "enum", List.of("PRESENCIAL", "REMOTO", "HIBRIDO"))),
                "nivel", Map.of("type", List.of("string", "null"),
                    "enum", Arrays.asList("BOLSA", "ESTAGIO", "JUNIOR", "PLENO", "SENIOR", null)),
                "cargaHoraria", Map.of("type", List.of("integer", "null")),
                "dataFim", Map.of("type", List.of("string", "null"), "format", "date"),
                "valor", Map.of("type", List.of("number", "null")),
                "tecnologias", Map.of("type", "array", "items", texto)),
            "required", List.of("link", "titulo"));

        return Map.of(
            "type", "object",
            "properties", Map.of("vagas", Map.of("type", "array", "items", vaga)),
            "required", List.of("vagas"));
    }
}

*/