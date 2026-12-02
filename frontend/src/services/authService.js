
import api from "./api";

export const loginAdmin = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });

  const { token, admin } = response.data;

  if (!token) {
    throw new Error("Login response did not contain a token");
  }

  localStorage.setItem("adminToken", token);
  localStorage.setItem("adminUser", JSON.stringify(admin));

  return admin;
};

export const getAdmin = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

export const logoutAdmin = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");
};
