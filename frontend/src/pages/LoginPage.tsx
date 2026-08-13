import { Navigate } from 'react-router-dom';
import { isAuthenticated, login, register } from '../auth/keycloak';

export function LoginPage() {
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container">
      <div className="card auth-card">
        <h1>Rex</h1>
        <p className="auth-subtitle">Track and share art you recommend.</p>
        <div className="actions auth-actions">
          <button className="btn" type="button" onClick={() => void login()}>
            Log in
          </button>
          <button className="btn secondary" type="button" onClick={() => void register()}>
            Create account
          </button>
        </div>
        <p className="auth-note">
          New users are redirected to Keycloak to set up username, email, and password.
        </p>
      </div>
    </div>
  );
}
