package org.justice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DockerService {

    public List<String> getComposeWorkingDirs() {
        List<String> workingDirs = new ArrayList<>();

        try {
            Process process = new ProcessBuilder("docker", "ps", "-q")
                    .redirectErrorStream(true)
                    .start();

            List<String> containerIds = new BufferedReader(new InputStreamReader(process.getInputStream()))
                    .lines()
                    .filter(line -> !line.isEmpty())
                    .toList();

            for (String containerId : containerIds) {
                Process inspect = new ProcessBuilder("docker", "inspect", containerId)
                        .redirectErrorStream(true)
                        .start();

                String json = new BufferedReader(new InputStreamReader(inspect.getInputStream()))
                        .lines()
                        .collect(Collectors.joining());

                ObjectMapper mapper = new ObjectMapper();
                JsonNode node = mapper.readTree(json);

                String workingDir = node.get(0)
                        .path("Config")
                        .path("Labels")
                        .path("com.docker.compose.project.working_dir")
                        .asText(null);

                if (workingDir != null) {
                    workingDirs.add(workingDir);
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }

        return workingDirs;
    }
}
