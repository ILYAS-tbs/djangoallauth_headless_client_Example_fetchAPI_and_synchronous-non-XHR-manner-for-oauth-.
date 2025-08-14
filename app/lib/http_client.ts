import { getCSRFToken } from "./get_csrftoken";

const URLS = {
  SIGNUP: "http://127.0.0.1:8000/user-auth/_allauth/browser/v1/auth/signup",
  LOGOUT: "http://127.0.0.1:8000/user-auth/_allauth/browser/v1/auth/session",
};

export type SignupPayload = {
  email: string;
  phone: string;
  username: string;
  password: string;
};
async function signup(payload: SignupPayload, csrfToken: string) {
  if (!csrfToken) {
    throw new Error("CSRF Token is empty or null");
  }
  try {
    const response = await fetch(URLS.SIGNUP, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    return { ok: response.ok, status: response.status, data: data };
  } catch (error) {
    return { ok: false, error: error };
  }
}

//! Logout
async function logout(csrfToken: string) {
  if (!csrfToken) {
    throw new Error("CSRF Token is empty or null");
  }
  try {
    const response = await fetch(URLS.LOGOUT, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      credentials: "include",
    });

    const data = await response.json();
    return { ok: response.ok, status: response.status, data: data };
  } catch (error) {
    return { ok: false, error: error };
  }
}

export const http_client = {
  signup: signup,
  logout: logout,
};
