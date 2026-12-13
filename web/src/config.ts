// Where the signed-in dashboard (ip/) runs. Override with VITE_APP_URL at build time.
export const APP_URL = (import.meta.env.VITE_APP_URL ?? 'http://localhost:3000').replace(/\/$/, '')
export const SIGNUP_URL = `${APP_URL}/signup`
export const LOGIN_URL = `${APP_URL}/login`
