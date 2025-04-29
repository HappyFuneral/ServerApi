package org.justice.controller;

import org.justice.service.DockerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/docker")
public class DockerController {

    private final DockerService dockerService;

    public DockerController(DockerService dockerService) {
        this.dockerService = dockerService;
    }

    @GetMapping("/compose-paths")
    public ResponseEntity<List<String>> getComposePaths() {
        List<String> paths = dockerService.getComposeWorkingDirs();
        return ResponseEntity.ok(paths);
    }
}