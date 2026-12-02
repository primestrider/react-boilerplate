import axios from "axios"

import { env } from "@/plugins/env"

import { setupInterceptors } from "./interceptor"

const axiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30 * 1000, // 30 seconds
})

setupInterceptors(axiosInstance)

export default axiosInstance
