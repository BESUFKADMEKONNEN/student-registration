// api/auth/studentAuth.ts
import axios from "axios";

export const studentLogin = (data: { username: string; password: string }) => {
  return axios.post("/api/student/login", data);
};

export const getStudentInfo = () => {
  return axios.get("/api/student/me");
};
