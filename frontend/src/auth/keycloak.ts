import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL ?? 'http://localhost:8180',
  realm: import.meta.env.VITE_KEYCLOAK_REALM ?? 'rex',
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID ?? 'rex-frontend',
});

let initPromise: Promise<boolean> | null = null;

export function initAuth(): Promise<boolean> {
  if (!initPromise) {
    initPromise = keycloak.init({
      onLoad: 'check-sso',
      pkceMethod: 'S256',
      checkLoginIframe: false,
    });
  }
  return initPromise;
}

export function login(): Promise<void> {
  return keycloak.login();
}

export function register(): Promise<void> {
  return keycloak.register({ redirectUri: window.location.origin });
}

export function logout(): Promise<void> {
  return keycloak.logout({ redirectUri: window.location.origin });
}

export function isAuthenticated(): boolean {
  return Boolean(keycloak.authenticated);
}

export async function getAccessToken(): Promise<string | undefined> {
  if (!keycloak.authenticated) {
    return undefined;
  }

  try {
    await keycloak.updateToken(30);
  } catch {
    await login();
    return undefined;
  }

  return keycloak.token;
}

export { keycloak };
