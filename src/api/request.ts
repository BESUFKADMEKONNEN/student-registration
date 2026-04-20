import axios from "axios";
import { config } from "@/config";

const request = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 15000,
});

export default request;
