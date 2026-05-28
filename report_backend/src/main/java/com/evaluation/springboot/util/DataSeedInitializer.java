package com.evaluation.springboot.util;

import com.evaluation.springboot.entity.GeneratedReport;
import com.evaluation.springboot.entity.ReportContentDocument;
import com.evaluation.springboot.entity.ReportTemplate;
import com.evaluation.springboot.repository.GeneratedReportRepository;
import com.evaluation.springboot.repository.ReportContentRepository;
import com.evaluation.springboot.repository.ReportTemplateRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeedInitializer implements CommandLineRunner {
    private final ReportTemplateRepository templateRepository;
    private final GeneratedReportRepository reportRepository;
    private final ReportContentRepository contentRepository;

    public DataSeedInitializer(
            ReportTemplateRepository templateRepository,
            GeneratedReportRepository reportRepository,
            ReportContentRepository contentRepository
    ) {
        this.templateRepository = templateRepository;
        this.reportRepository = reportRepository;
        this.contentRepository = contentRepository;
    }

    @Override
    public void run(String... args) {
        seedTemplate("Executive Summary", "EXEC-01");
        seedTemplate("Technical Deep Dive", "TECH-02");
        seedTemplate("Operational Audit", "OPS-03");

        if (reportRepository.count() == 0) {
            ReportTemplate template = templateRepository.findAll().get(0);
            ReportContentDocument content = contentRepository.save(new ReportContentDocument(
                    "Initial Platform Readiness",
                    "PostgreSQL tables in the Report Generator database are connected to the Spring Boot backend. The React frontend can create, preview, search, and list generated reports through this service."
            ));
            reportRepository.save(new GeneratedReport("Sample Infrastructure Report", "admin", template, content));
        }
    }

    private void seedTemplate(String name, String styleCode) {
        if (!templateRepository.existsByName(name)) {
            templateRepository.save(new ReportTemplate(name, styleCode));
        }
    }
}