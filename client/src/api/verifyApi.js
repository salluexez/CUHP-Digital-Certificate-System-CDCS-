import api from "./axios";

export async function verifyCertificate(certificateId) {
  const { data } = await api.get("/verify", {
    params: { certificateId },
  });
  return data.data;
}
