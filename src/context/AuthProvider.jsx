import { useState, useEffect, createContext } from "react";
import clienteAxios from "../config/axios";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
	const [auth, setAuth] = useState({});
	const [cargando, setCargando] = useState(true);

	const iniciarSesion = async () => {
		const token = localStorage.getItem("apv_token");
		if (!token) {
			setCargando(false);
			return;
		}
		
		try {
			const { data } = await clienteAxios("/veterinarios/perfil");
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
			console.error("error en la autenticación");
			console.error(error);
		} finally {
			setCargando(false);
		}
	};

	const cerrarSesion = () => {
		localStorage.removeItem("apv_token");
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
