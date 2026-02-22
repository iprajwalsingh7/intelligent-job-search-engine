const INGEST_API_URL = 'http://localhost:9091/api/jobs';
const SEARCH_API_URL = 'http://localhost:9092/api/search/jobs';

const jobForm = document.getElementById('jobForm');
const postMessage = document.getElementById('postMessage');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');

jobForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newJob = {
        title: document.getElementById('title').value,
        company: document.getElementById('company').value,
        location: document.getElementById('location').value,
        jobType: document.getElementById('jobType').value,
        salary: parseFloat(document.getElementById('salary').value),
        description: document.getElementById('description').value
    };

    try {
        const response = await fetch(INGEST_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newJob)
        });

        if (response.ok) {
            showMessage('Job posted successfully to MySQL and synced to Elasticsearch!', 'success');
            jobForm.reset();
            fetchAllJobs();
        } else {
            showMessage('Failed to post job. Make sure the backend is running.', 'error');
        }
    } catch (error) {
        showMessage('Error fetching API: ' + error.message, 'error');
    }
});

function showMessage(msg, type) {
    postMessage.textContent = msg;
    postMessage.className = `message ${type}`;
    setTimeout(() => {
        postMessage.classList.add('hidden');
    }, 5000);
}

searchBtn.addEventListener('click', () => {
    const keyword = searchInput.value.trim();
    if (keyword) {
        searchJobs(keyword);
    } else {
        fetchAllJobs();
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const keyword = searchInput.value.trim();
        if (keyword) {
            searchJobs(keyword);
        } else {
            fetchAllJobs();
        }
    }
});

async function searchJobs(keyword) {
    resultsContainer.innerHTML = '<p class="empty-state">Searching in Elasticsearch...</p>';
    try {
        const response = await fetch(`${SEARCH_API_URL}?keyword=${encodeURIComponent(keyword)}`);
        const jobs = await response.json();
        renderJobs(jobs);
    } catch (error) {
        resultsContainer.innerHTML = `<p class="empty-state" style="color:red;">Error connecting to Search Service (Port 9092): ${error.message}</p>`;
    }
}

async function fetchAllJobs() {
    resultsContainer.innerHTML = '<p class="empty-state">Fetching jobs...</p>';
    try {
        const response = await fetch(INGEST_API_URL); // Hits the 8080 generic GET
        const jobs = await response.json();
        renderJobs(jobs);
    } catch (error) {
        resultsContainer.innerHTML = `<p class="empty-state" style="color:red;">Error connecting to API: ${error.message}</p>`;
    }
}

function renderJobs(jobs) {
    if (!jobs || jobs.length === 0) {
        resultsContainer.innerHTML = '<p class="empty-state">No jobs found matching your criteria.</p>';
        return;
    }

    resultsContainer.innerHTML = '';

    jobs.forEach(job => {
        const salaryFormatted = job.salary ? `$${job.salary.toLocaleString()}` : 'Not specified';
        const datePosted = job.postedAt ? new Date(job.postedAt).toLocaleDateString() : 'Just now';

        const jobEl = document.createElement('div');
        jobEl.className = 'job-card';
        jobEl.innerHTML = `
            <div class="job-header">
                <div>
                    <div class="job-title">${job.title}</div>
                    <div class="job-company">${job.company}</div>
                </div>
                <div class="job-salary">${salaryFormatted}</div>
            </div>
            <p class="job-description">${job.description}</p>
            <div class="job-tags">
                <span class="tag">📍 ${job.location}</span>
                <span class="tag">💼 ${job.jobType}</span>
                <span class="tag">🕒 ${datePosted}</span>
            </div>
        `;
        resultsContainer.appendChild(jobEl);
    });
}

window.addEventListener('DOMContentLoaded', fetchAllJobs);
