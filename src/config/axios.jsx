import axios from "axios";

const API_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const clienteAxios = axios.create({
	baseURL: `${API_BACKEND_URL}`,
	headers: {
		"Content-Type": "application/json",
	},
});
clienteAxios.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("apv_token");

		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}

		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);
clienteAxios.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401) {
			localStorage.removeItem("apv_token");
		}
		return Promise.reject(error);
	}
);
export default clienteAxios;
