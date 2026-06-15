import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/resume",
});

export const getData = () => API.get("/");
export const addData = (data) => API.post("/", data);
export const deleteData = (id) => API.delete(`/${id}`);
export const updateData = (id, data) => API.put(`/${id}`, data);