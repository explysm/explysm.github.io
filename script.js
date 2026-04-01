document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('repo-container');
    const username = 'explysm';
    const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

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
            
            repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

            repos.forEach(repo => {
                const card = createRepoCard(repo);
                container.appendChild(card);
            });
        })
        .catch(error => {
            container.innerHTML = `
                <div class="error">
                    <span class="material-symbols-outlined" style="font-size: 3rem">error</span>
                    <p class="body-large">Failed to load repositories: ${error.message}</p>
                    <md-filled-button onclick="location.reload()">Retry</md-filled-button>
                </div>
            `;
        });

    function createRepoCard(repo) {
        const card = document.createElement('md-outlined-card');
        card.className = 'repo-card';
        // Make the entire card a link
        card.onclick = () => window.open(repo.html_url, '_blank');

        const langColor = languageColors[repo.language] || '#ccc';
        const updatedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        let topicsHtml = '';
        if (repo.topics && repo.topics.length > 0) {
            topicsHtml = `<div class="repo-topics">
                ${repo.topics.map(topic => `<span class="topic-tag label-medium">${topic}</span>`).join('')}
            </div>`;
        }

        let languageHtml = '';
        if (repo.language) {
            languageHtml = `
                <div class="meta-item">
                    <span class="language-color" style="background-color: ${langColor}"></span>
                    <span class="label-medium">${repo.language}</span>
                </div>
            `;
        }

        card.innerHTML = `
            <div class="card-content">
                <div class="repo-header">
                    <span class="repo-name title-large">${repo.name}</span>
                    <span class="repo-visibility label-medium">${repo.visibility || 'public'}</span>
                </div>
                <p class="repo-description body-medium">${repo.description || 'No description provided.'}</p>
                <div class="repo-meta">
                    ${languageHtml}
                    <div class="meta-item">
                        <span class="material-symbols-outlined">star</span>
                        <span class="label-medium">${repo.stargazers_count}</span>
                    </div>
                    <div class="meta-item">
                        <span class="material-symbols-outlined">account_tree</span>
                        <span class="label-medium">${repo.forks_count}</span>
                    </div>
                    <div class="meta-item">
                        <span class="material-symbols-outlined">history</span>
                        <span class="label-medium">Updated ${updatedDate}</span>
                    </div>
                </div>
                ${topicsHtml}
            </div>
        `;

        return card;
    }
});
