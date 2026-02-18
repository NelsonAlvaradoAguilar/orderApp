const API_URL = "http://127.0.0.1:8000"; // your FastAPI backend
import axios from "axios";
export const getTasks = () => axios.get(`${API_URL}/tasks`);
export const createTask = (task) => axios.post(`${API_URL}/tasks`, task);
export const completeTask = (id) => axios.put(`${API_URL}/tasks/${id}`);
export const deleteTask = (id) => axios.delete(`${API_URL}/tasks/${id}`);
