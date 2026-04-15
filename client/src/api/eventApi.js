import api from "./axios";

export async function fetchEvents() {
  const { data } = await api.get("/events");
  return data.data.events;
}

export async function createEvent(payload) {
  const { data } = await api.post("/events", payload);
  return data.data.event;
}

export async function updateEvent(id, payload) {
  const { data } = await api.put(`/events/${id}`, payload);
  return data.data.event;
}

export async function deleteEvent(id) {
  const { data } = await api.delete(`/events/${id}`);
  return data.data;
}
