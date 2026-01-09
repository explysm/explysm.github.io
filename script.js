document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('repo-container');
    const username = 'explysm';
    const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

    // Language colors mapping (simplified)
    const languageColors = {
        'JavaScript': '#f1e05a',
        'TypeScript': '#2b7489',
        'Python': '#3572A5',
        'HTML': '#e34c26',
        'CSS': '#563d7c',
        'Java': '#b07219',
        'C++': '#f34b7d',
        'C': '#555555',
        'Rust': '#dea584',
        'Go': '#00ADD8',
        'Shell': '#89e051',
        // Add more as needed or fetch from a source if necessary
    };

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`GitHub API Error: ${response.status}`);
            }
            return response.json();
        })
        .then(repos => {
            container.innerHTML = '';
            
            // Sort by updated_at desc just in case API didn't perfectly sort it
            repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

            repos.forEach(repo => {
                const card = createRepoCard(repo);
                container.appendChild(card);
            });
        })
        .catch(error => {
            container.innerHTML = `<div class="error">Failed to load repositories: ${error.message}</div>`;
        });

    function createRepoCard(repo) {
        const div = document.createElement('div');
        div.className = 'repo-card';

        const langColor = languageColors[repo.language] || '#ccc';
        const updatedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        // Topics HTML
        let topicsHtml = '';
        if (repo.topics && repo.topics.length > 0) {
            topicsHtml = `<div class="repo-topics">
                ${repo.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
            </div>`;
        }

        // Language HTML
        let languageHtml = '';
        if (repo.language) {
            languageHtml = `
                <div class="meta-item">
                    <span class="language-color" style="background-color: ${langColor}"></span>
                    <span>${repo.language}</span>
                </div>
            `;
        }

        div.innerHTML = `
            <div class="repo-header">
                <a href="${repo.html_url}" class="repo-name" target="_blank">${repo.name}</a>
                <span class="repo-visibility">${repo.visibility || 'public'}</span>
            </div>
            <p class="repo-description">${repo.description || 'No description provided.'}</p>
            <div class="repo-meta">
                ${languageHtml}
                <div class="meta-item">
                    <span>★</span>
                    <span>${repo.stargazers_count}</span>
                </div>
                <div class="meta-item">
                    <span>⑂</span>
                    <span>${repo.forks_count}</span>
                </div>
                <div class="meta-item">
                    <span>Updated ${updatedDate}</span>
                </div>
            </div>
            ${topicsHtml}
        `;

        return div;
    }
});
