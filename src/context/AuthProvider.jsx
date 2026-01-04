import { useState, useEffect, createContext } from "react";
import clienteAxios from "../config/axios";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
	const [auth, setAuth] = useState({});
	const [cargando, setCargando] = useState(true);

	const iniciarSesion = async () => {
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
			setAuth({
				veterinario: {
					nombre: data.veterinario.nombre,
					email: data.veterinario.email,
					token,
					_id: data.veterinario._id,
				},
			});
		} catch (error) {
			setAuth({});
			console.error(error.response.data.msg);
		} finally {
			setCargando(false);
		}
	};

	const cerrarSesion = () => {
		localStorage.removeItem("token");
		setAuth({});
	};

	useEffect(() => {
		iniciarSesion();
	}, []);

	return (
		<AuthContext.Provider
			value={{
				auth,
				setAuth,
				cargando,
				iniciarSesion,
				cerrarSesion
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};
export { AuthProvider };

export default AuthContext;
