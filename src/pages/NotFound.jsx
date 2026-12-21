
import { Link } from "react-router-dom";

function NotFound() {
return (
<main className="page not-found">
    <h1>404</h1>
    <p>Sorry, this page could not be found.</p>
    <Link to="/" className="primary-btn">Back to Home</Link>
</main>
);
}

export default NotFound;
