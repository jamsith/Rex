import { Link, Outlet } from 'react-router-dom';
import { logout } from '../auth/keycloak';

export function AppLayout() {
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Rex</h1>
          <p>Track and share art you recommend.</p>
        </div>
        <div className="actions">
          <Link className="btn secondary" to="/">
            Library
          </Link>
          <Link className="btn" to="/recommendations/new">
            Add Recommendation
          </Link>
          <button className="btn secondary" type="button" onClick={() => void logout()}>
            Log out
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
