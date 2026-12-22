
function SearchBar({ username, setUsername, onSearch }) {
const handleSubmit = (e) => {
e.preventDefault();
onSearch();
};

return (
<form className="search-form" onSubmit={handleSubmit}>
    <input
    type="text"
    placeholder="Enter GitHub username..."
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    />

    <button type="submit">
    Search GitHub
    </button>
</form>
);
}

export default SearchBar;
