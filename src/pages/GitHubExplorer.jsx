
import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar";
import UserProfile from "../components/UserProfile";
import RepositoryCard from "../components/RepositoryCard";
import useDebounce from "../hooks/useDebounce";
import "./GitHubExplorer.css";
function GitHubExplorer() {
const [username, setUsername] = useState("octocat");
const [user, setUser] = useState(null);
const [repos, setRepos] = useState([]);

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [repoFilter, setRepoFilter] = useState("");

const debouncedUsername = useDebounce(username, 500);

useEffect(() => {
const controller = new AbortController();

async function fetchGitHubData() {
    if (!debouncedUsername.trim()) {
    setUser(null);
    setRepos([]);
    setError("");
    setLoading(false);
    return;
    }

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);

    try {
    const headers = {
        Accept: "application/vnd.github+json",
    };

    const userResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(
        debouncedUsername.trim()
        )}`,
        { headers, signal: controller.signal }
    );

    if (!userResponse.ok) {
        if (userResponse.status === 404) {
        throw new Error("GitHub user not found.");
        }

        if (userResponse.status === 403) {
        throw new Error(
            "GitHub API rate limit reached. Try again later."
        );
        }

        throw new Error("Failed to fetch user information.");
    }

    const userData = await userResponse.json();

    const reposResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(
        debouncedUsername.trim()
        )}/repos?sort=updated&per_page=100`,
        { headers, signal: controller.signal }
    );

    if (!reposResponse.ok) {
        throw new Error("Failed to fetch repositories.");
    }

    const reposData = await reposResponse.json();

    setUser(userData);
    setRepos(reposData);

    } catch (err) {
    if (err.name !== "AbortError") {
        setError(err.message);
    }
    } finally {
    if (!controller.signal.aborted) {
        setLoading(false);
    }
    }
}

fetchGitHubData();

return () => controller.abort();

}, [debouncedUsername]);

const filteredRepos = repos
.filter((repo) =>
    repo.name.toLowerCase().includes(repoFilter.toLowerCase())
)
.sort(
    (a, b) => b.stargazers_count - a.stargazers_count
);

return (
<main className="explorer">
    <section className="explorer-header">
    <span className="eyebrow">DEVELOPER DISCOVERY</span>

    <h1>
        Explore <span>GitHub.</span>
    </h1>

    <p>
        Discover developers and explore their open-source projects.
    </p>

    <SearchBar
        username={username}
        setUsername={setUsername}
        onSearch={() => {
        if (username === debouncedUsername) {
            setUsername(username);
        }
        }}
    />
    </section>

    {loading && (
    <p className="status-message">
        Loading GitHub data...
    </p>
    )}

    {error && (
    <p className="error-message" role="alert">
        {error}
    </p>
    )}

    {!loading && user && (
    <>
        <UserProfile user={user} />

        <section className="repositories">
        <div className="repo-heading">
            <h2>Repositories</h2>

            <input
            type="search"
            placeholder="Filter repositories..."
            value={repoFilter}
            onChange={(e) => setRepoFilter(e.target.value)}
            />
        </div>

        <div className="repo-grid">
            {filteredRepos.map((repo) => (
            <RepositoryCard
                key={repo.id}
                repo={repo}
            />
            ))}
        </div>

        {filteredRepos.length === 0 && (
            <p>No matching repositories found.</p>
        )}
        </section>
    </>
    )}
</main>
);
}

export default GitHubExplorer;
