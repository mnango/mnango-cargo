import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000" });

export const registerUser = (data) => API.post("/users/register", data);
export const requestCargo = (data) => API.post("/cargo/request", data);
