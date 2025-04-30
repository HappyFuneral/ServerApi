package org.justice.controller;



import org.springframework.web.bind.annotation.*;


import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.util.*;

@RestController
@RequestMapping("/api/compose")
public class DockerComposeController {

    // Ahol a docker-compose.yml található
    private final String composeBase = System.getenv("COMPOSE_BASE");

    private File getProjectDir(String project) {
        return new File(composeBase + "/" + project);
    }

    private String runComposeCommand(String project, String... args) throws Exception {
        List<String> command = new ArrayList<>();
        command.add("/usr/bin/docker"); // vagy ahol van
        command.add("compose");
        command.addAll(Arrays.asList(args));

        ProcessBuilder pb = new ProcessBuilder(command);
        pb.directory(getProjectDir(project));
        pb.inheritIO(); // debughoz jó
        Process process = pb.start();


        BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
        StringBuilder output = new StringBuilder();
        String line;
        while ((line = reader.readLine()) != null) {
            output.append(line).append("\n");
        }

        int exitCode = process.waitFor();
        if (exitCode != 0) {
            throw new RuntimeException("Hiba a parancs futtatásakor: " + String.join(" ", command) +
                    "\nKimenet:\n" + output.toString());
        }

        return output.toString().trim();
    }


    @PostMapping("/{project}/down")
    public Map<String, String> composeDown(@PathVariable String project) throws Exception {
        runComposeCommand(project,"down");
        return Map.of("status", "containers stopped");
    }

    @GetMapping("/{project}/services")
    public Map<String, List<String>> listServices(@PathVariable String project) throws Exception {
        String output = runComposeCommand(project,"config", "--services");
        List<String> services = Arrays.asList(output.split("\n"));
        return Map.of("services", services);
    }

    @GetMapping("/{project}/containers")
    public List<Map<String, String>> listContainers(@PathVariable String project) throws Exception {
        String output = runComposeCommand(project,"ps");
        List<Map<String, String>> containers = new ArrayList<>();
        String[] lines = output.split("\n");

        if (lines.length < 2) return containers;

        for (int i = 2; i < lines.length; i++) { // skip header
            String[] parts = lines[i].trim().split("\\s{2,}");
            if (parts.length >= 3) {
                Map<String, String> container = new HashMap<>();
                container.put("name", parts[0]);
                container.put("status", parts[1]);
                container.put("port", parts.length >= 4 ? parts[3] : "");
                containers.add(container);
            }
        }
        return containers;
    }

    @GetMapping("/{project}/logs/")
    public List<String> getLogs(@PathVariable String project) throws Exception {
        File logs = new File(getProjectDir(project)+"/data/logs/latest.txt");
        List<String> log = new ArrayList<>();
        Scanner reader = new Scanner(logs);
        while (reader.hasNextLine()) {
            String data = reader.nextLine();
            log.add(data);
        }
        return log;
    }

    @PostMapping("/{project}/up")
    public Map<String, String> up(@PathVariable String project) throws Exception {
        runComposeCommand(project, "up", "-d","--build");
        return Map.of("status", "started");
    }

    @GetMapping
    public List<String> listProjects() {
        File base = new File(composeBase);
        return Arrays.stream(Objects.requireNonNull(base.listFiles(File::isDirectory)))
                .map(File::getName)
                .toList();
    }
}
