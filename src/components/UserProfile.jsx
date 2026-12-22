
function UserProfile({ user }) {
if (!user) return null;

return (
<section className="profile-card">
    <img
    src={user.avatar_url}
    alt={`${user.login} profile`}
    />

    <h2>{user.name || user.login}</h2>

    <p>@{user.login}</p>

    <p>{user.bio || "No bio available."}</p>

    <div className="profile-stats">
    <div>
        <strong>{user.public_repos}</strong>
        <span>Repositories</span>
    </div>

    <div>
        <strong>{user.followers}</strong>
        <span>Followers</span>
    </div>

    <div>
        <strong>{user.following}</strong>
        <span>Following</span>
    </div>
    </div>

    <a
    href={user.html_url}
    target="_blank"
    rel="noopener noreferrer"
    >
    View GitHub Profile →
    </a>
</section>
);
}

export default UserProfile;
