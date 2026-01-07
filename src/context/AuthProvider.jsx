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
					telefono: data.veterinario.telefono,
					web: data.veterinario.web,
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

	const actualizarPerfil = async (perfil) => {
		// const { veterinario } = perfil;
		try {
			const url = `/veterinarios/perfil/${perfil._id}`;
			await clienteAxios.put(url, perfil);
			return { msg: "Almacenado correctamente", error: false };
		} catch (error) {
			return { msg: error.response.data.msg, error: true };
		}
	}

	const actualizarPwd = async (pwd)=>{
		try {
			const url = '/veterinarios/actualizar-password'
			const { data } = await clienteAxios.put(url, pwd);
			console.log(data)
			return {msg: data.msg}
		} catch (error) {
			console.log(error)
			return { msg: error.response.data.msg, error: true};
		}
	}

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
				cerrarSesion,
				actualizarPerfil,
				actualizarPwd
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};
export { AuthProvider };

export default AuthContext;
