export const baseUrl = "http://localhost:5000";

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const authHeaders = () =>
  accessToken ? { Authorization: `Bearer ${accessToken}` } : {};