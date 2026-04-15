import api from "./axios";

export async function loginAdmin(payload) {
  const { data } = await api.post("/auth/login", payload);
  return data.data;
}

export async function getCurrentAdmin() {
  const { data } = await api.get("/auth/me");
  return data.data;
}
