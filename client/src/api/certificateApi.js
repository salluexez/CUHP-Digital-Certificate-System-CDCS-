import api from "./axios";

export async function fetchDashboardSummary() {
  const { data } = await api.get("/certificates/dashboard-summary");
  return data.data;
}

export async function generateCertificates(payload) {
  const { data } = await api.post("/certificates/generate", payload);
  return data.data.certificates;
}

export async function fetchCertificates(params = {}) {
  const { data } = await api.get("/certificates", { params });
  return data.data;
}

export async function revokeCertificate(id, reason) {
  const { data } = await api.patch(`/certificates/${id}/revoke`, { reason });
  return data.data.certificate;
}
