import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="notfound-page">
      <div className="notfound-content animate-scale-in">
        <span className="notfound-emoji">🎬</span>
        <h1 className="notfound-title">Lost in the cinema?</h1>
        <p className="notfound-text">
          The page you're looking for doesn't exist. Let's get you back to the
          good stuff.
        </p>
        <Link to="/" className="btn btn-primary notfound-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
