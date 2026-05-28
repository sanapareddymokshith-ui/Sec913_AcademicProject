package com.evaluation.springboot.controller;

import com.evaluation.springboot.entity.GeneratedReport;
import com.evaluation.springboot.repository.GeneratedReportRepository;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/search")
public class SemanticSearchController {
    private final GeneratedReportRepository reportRepository;

    public SemanticSearchController(GeneratedReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    @PostMapping("/semantic")
    public List<Map<String, Object>> semanticSearch(@RequestBody Map<String, String> body) {
        String query = body.getOrDefault("query", "").trim();
        if (query.isEmpty()) return List.of();

        return reportRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(report -> toSearchResult(query, report))
                .filter(result -> ((Double) result.get("score")) > 0)
                .sorted((left, right) -> Double.compare((Double) right.get("score"), (Double) left.get("score")))
                .limit(8)
                .toList();
    }

    private Map<String, Object> toSearchResult(String query, GeneratedReport report) {
        String content = report.getContent().getContent();
        String searchableText = String.join(" ",
                report.getTitle(),
                report.getTemplate().getName(),
                report.getContent().getSectionTitle(),
                content
        );

        Map<String, Object> result = new HashMap<>();
        result.put("reportId", report.getId());
        result.put("reportTitle", report.getTitle());
        result.put("content", content);
        result.put("score", cosineSimilarity(query, searchableText));
        return result;
    }

    private double cosineSimilarity(String left, String right) {
        Map<String, Integer> leftCounts = wordCounts(left);
        Map<String, Integer> rightCounts = wordCounts(right);
        Set<String> vocabulary = new HashSet<>();
        vocabulary.addAll(leftCounts.keySet());
        vocabulary.addAll(rightCounts.keySet());

        double dot = 0;
        double leftMagnitude = 0;
        double rightMagnitude = 0;
        for (String term : vocabulary) {
            int a = leftCounts.getOrDefault(term, 0);
            int b = rightCounts.getOrDefault(term, 0);
            dot += a * b;
            leftMagnitude += a * a;
            rightMagnitude += b * b;
        }
        if (leftMagnitude == 0 || rightMagnitude == 0) return 0;
        return dot / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
    }

    private Map<String, Integer> wordCounts(String text) {
        Map<String, Integer> counts = new HashMap<>();
        for (String word : tokenize(text)) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        return counts;
    }

    private List<String> tokenize(String text) {
        String cleaned = text.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9\\s]", " ");
        List<String> words = new ArrayList<>();
        for (String word : cleaned.split("\\s+")) {
            if (!word.isBlank()) words.add(word);
        }
        return words;
    }
}