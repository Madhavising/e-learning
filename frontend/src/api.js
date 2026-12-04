// export const baseUrl = "http://localhost:5000";

export const baseUrl = "http://localhost:5000";

export const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});