const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const errorMsg = document.getElementById('error-msg');
const profileContainer = document.getElementById('profile-container');
const reposList = document.getElementById('repos-list');

// UI Elements
const avatar = document.getElementById('avatar');
const nameEl = document.getElementById('name');
const loginEl = document.getElementById('login');
const bioEl = document.getElementById('bio');
const reposCount = document.getElementById('repos');
const followersCount = document.getElementById('followers');
const followingCount = document.getElementById('following');

const API_URL = 'https://api.github.com/users/';

async function searchUser() {
    const username = searchInput.value.trim();
    if (!username) return;

    errorMsg.classList.add('hidden');

    try {
        // Fetch User
        const userResponse = await fetch(`${API_URL}${username}`);

        if (!userResponse.ok) {
            if (userResponse.status === 404) {
                errorMsg.classList.remove('hidden');
                profileContainer.classList.add('hidden');
                return;
            }
            throw new Error('Network error');
        }

        const userData = await userResponse.json();
        renderProfile(userData);

        // Fetch Repos
        const reposResponse = await fetch(`${API_URL}${username}/repos?sort=created&per_page=5`);
        const reposData = await reposResponse.json();
        renderRepos(reposData);

        profileContainer.classList.remove('hidden');

    } catch (error) {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
    }
}

function renderProfile(user) {
    avatar.src = user.avatar_url;
    nameEl.textContent = user.name || user.login;
    loginEl.textContent = `@${user.login}`;
    loginEl.href = user.html_url;
    bioEl.textContent = user.bio || 'This profile has no bio';
    reposCount.textContent = user.public_repos;
    followersCount.textContent = user.followers;
    followingCount.textContent = user.following;
}

function renderRepos(repos) {
    reposList.innerHTML = '';

    if (repos.length === 0) {
        reposList.innerHTML = '<p style="color:var(--text-secondary)">No public repositories found.</p>';
        return;
    }

    repos.forEach(repo => {
        const repoEl = document.createElement('a');
        repoEl.classList.add('repo-item');
        repoEl.href = repo.html_url;
        repoEl.target = '_blank';

        repoEl.innerHTML = `
            <div class="repo-name">${repo.name}</div>
            <div class="repo-desc">${repo.description || 'No description available'}</div>
            <div class="repo-stats">
                <span>⭐ ${repo.stargazers_count}</span>
                <span>🍴 ${repo.forks_count}</span>
                <span>🗓️ ${new Date(repo.created_at).toLocaleDateString()}</span>
            </div>
        `;

        reposList.appendChild(repoEl);
    });
}

// Event Listeners
searchBtn.addEventListener('click', searchUser);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchUser();
    }
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.querySelector('span:nth-child(1)').textContent = isDark ? 'LIGHT' : 'DARK';
    themeToggle.querySelector('span:nth-child(2)').textContent = isDark ? '☀️' : '🌙';
});
