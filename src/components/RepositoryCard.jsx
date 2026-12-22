
function RepositoryCard({ repo }) {
return (
<article className="repo-card">
    <h3>{repo.name}</h3>

    <p>
    {repo.description || "No description available."}
    </p>

    <div className="repo-info">
    <span>⭐ {repo.stargazers_count}</span>
    <span>⑂ {repo.forks_count} Forks</span>
    <span>{repo.language || "Other"}</span>
    </div>

    <a
    href={repo.html_url}
    target="_blank"
    rel="noopener noreferrer"
    >
    View Repository →
    </a>
</article>
);
}

export default RepositoryCard;
