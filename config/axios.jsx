import axios from 'axios';

const API_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const clienteAxios = axios.create({
  baseURL: `${API_BACKEND_URL}`
})

export default clienteAxios;