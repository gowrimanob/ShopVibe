  import axios from "axios";

  // Base URL comes from .env (VITE_API_URL). Falls back to the MockAPI
  // project URL that was shared for this build.
  const BASE_URL =
    import.meta.env.VITE_API_URL || "https://6a44f44baab3faec3f6919af.mockapi.io";

  export const api = axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // "Test" is the MockAPI resource used to store registered users.
  // See README-AUTH.md for the exact fields it expects.
  export const USERS_ENDPOINT = "/Test";

  export default api;
