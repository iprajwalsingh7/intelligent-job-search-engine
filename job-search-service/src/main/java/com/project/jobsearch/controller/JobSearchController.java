package com.project.jobsearch.controller;

import com.project.jobsearch.model.JobDocument;
import com.project.jobsearch.service.JobSearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/search/jobs")
public class JobSearchController {

    private final JobSearchService jobSearchService;

    public JobSearchController(JobSearchService jobSearchService) {
        this.jobSearchService = jobSearchService;
    }

    @GetMapping
    public ResponseEntity<List<JobDocument>> searchJobs(@RequestParam("keyword") String keyword) {
        List<JobDocument> results = jobSearchService.searchJobs(keyword);
        return ResponseEntity.ok(results);
    }
}
