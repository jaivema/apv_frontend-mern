import { useState, useEffect, createContext } from "react";
import clienteAxios from "../config/axios";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
	const [auth, setAuth] = useState({});
	const [cargando, setCargando] = useState(true);

	const autenticarUsuario = async () => {
		const token = localStorage.getItem("token");
		if (!token) {
			setCargando(false);
			return;
		}
		const config = {
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
			},
    };
    
		try {
			const { data } = await clienteAxios("/veterinarios/perfil", config);
			setAuth(data);
		} catch (error) {
			setAuth({});
			console.error(error.response.data.msg);
		} finally {
			setCargando(false);
		}
  };
  
	useEffect(() => {
		autenticarUsuario();
  }, []);
  
	return (
		<AuthContext.Provider
			value={{ auth, setAuth, cargando, autenticarUsuario }}
		>
			{children}
		</AuthContext.Provider>
	);
};
export { AuthProvider };

export default AuthContext;
