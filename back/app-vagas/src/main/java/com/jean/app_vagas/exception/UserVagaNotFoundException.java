package com.jean.app_vagas.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class UserVagaNotFoundException extends RuntimeException {
    
    public UserVagaNotFoundException (String message) {
        super(message);
    }

}
