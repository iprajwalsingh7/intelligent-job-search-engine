package com.project.jobmanagement.service;

import com.project.jobmanagement.model.Job;
import com.project.jobmanagement.model.JobDocument;
import com.project.jobmanagement.repository.elastic.JobElasticRepository;
import com.project.jobmanagement.repository.jpa.JobRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final JobElasticRepository jobElasticRepository;

    public JobService(JobRepository jobRepository, JobElasticRepository jobElasticRepository) {
        this.jobRepository = jobRepository;
        this.jobElasticRepository = jobElasticRepository;
    }

    @Transactional
    public Job createJob(Job job) {
        Job savedJob = jobRepository.save(job);

        JobDocument elasticDoc = new JobDocument();
        elasticDoc.setId(savedJob.getId().toString());
        elasticDoc.setTitle(savedJob.getTitle());
        elasticDoc.setDescription(savedJob.getDescription());
        elasticDoc.setCompany(savedJob.getCompany());
        elasticDoc.setLocation(savedJob.getLocation());
        elasticDoc.setJobType(savedJob.getJobType());
        elasticDoc.setSalary(savedJob.getSalary());
        elasticDoc.setPostedAt(savedJob.getPostedAt());
        jobElasticRepository.save(elasticDoc);

        return savedJob;
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }
}
