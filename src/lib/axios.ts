import axios from "axios";

export const api = axios.create({
  baseURL: "http://213.6.16.34:5270/AGENT-PORTAL-GATEWAY",
  headers: { "Content-Type": "application/json" },
});
