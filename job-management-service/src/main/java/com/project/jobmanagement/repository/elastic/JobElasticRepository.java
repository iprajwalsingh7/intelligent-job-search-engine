package com.project.jobmanagement.repository.elastic;

import com.project.jobmanagement.model.JobDocument;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JobElasticRepository extends ElasticsearchRepository<JobDocument, String> {
}
