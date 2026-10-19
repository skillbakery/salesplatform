import { Link } from 'react-router';

// Catch-all route: any URL no other route matched.
function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>That address does not match any view. <Link to="/dashboard">Go to the dashboard</Link></p>
    </>
  );
}

export default NotFoundPage;
