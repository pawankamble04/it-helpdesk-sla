package com.helpdesk.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    private static final String SERVICE_NAME = "it-helpdesk-sla-api";
    private static final String STATUS_UP = "UP";

    @GetMapping("/api/health")
    public HealthResponse health() {
        return new HealthResponse(STATUS_UP, SERVICE_NAME);
    }

    public record HealthResponse(String status, String service) {
    }
}
