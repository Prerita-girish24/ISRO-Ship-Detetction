const API_BASE_URL = "http://127.0.0.1:8000/api";


// =========================
// TYPES
// =========================

type AuthResponse = {
  access_token: string;
  token_type: string;
};


// =========================
// TOKEN HELPERS
// =========================

export const getToken = (): string | null => {

  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem(
    "harboriq-token"
  );
};


export const setToken = (
  token: string
) => {

  localStorage.setItem(
    "harboriq-token",
    token
  );
};


export const removeToken = () => {

  localStorage.removeItem(
    "harboriq-token"
  );
};


// =========================
// AUTH REQUEST HELPER
// =========================

export const authFetch = async (
  endpoint: string,
  options: RequestInit = {}
) => {

  const token = getToken();

  const headers = new Headers(
    options.headers
  );

  // IMPORTANT:
  // Only set JSON content type
  // if body is NOT FormData

  if (!(options.body instanceof FormData)) {

    headers.set(
      "Content-Type",
      "application/json"
    );
  }

  // Attach JWT token

  if (token) {

    headers.set(
      "Authorization",
      `Bearer ${token}`
    );
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  // Auto logout on expired token

  if (response.status === 401) {

    removeToken();

    window.location.href = "/login";

    throw new Error(
      "Session expired"
    );
  }

  return response;
};


// =========================
// SIGNUP
// =========================

export const signup = async (
  email: string,
  password: string
): Promise<AuthResponse> => {

  const response = await fetch(
    `${API_BASE_URL}/auth/signup`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {

    throw new Error(
      data.detail ||
      "Signup failed"
    );
  }

  setToken(data.access_token);

  return data;
};


// =========================
// LOGIN
// =========================

export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {

  const response = await fetch(
    `${API_BASE_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {

    if (!response.ok) {

  console.log(
    "LOGIN ERROR:",
    data
  );

  throw new Error(

    JSON.stringify(
      data
    )

  );

}
  }

  setToken(data.access_token);

  return data;
};


// =========================
// LOGOUT
// =========================

export const logout = () => {

  removeToken();

  window.location.href =
    "/login";
};