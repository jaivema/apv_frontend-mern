import { createContext, useState, useEffect } from "react";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

const PacientesContext = createContext();
const PacientesProvider = ({ children }) => {
	const [pacientes, setPacientes] = useState([]);
	const [paciente, setPaciente] = useState([]);
	const { auth } = useAuth();

	useEffect(() => {
		if (auth.veterinario) {
			setPaciente([]);
			obtenerPacientes();
		}
	}, [auth]);
	
	const obtenerPacientes = async () => {
		try {
			const { data } = await clienteAxios("/pacientes");

			setPacientes(data);
		} catch (error) {
			console.error(error);
		}
	};

	const editarPaciente = (paciente) => {
		obtenerPacientes();
		return setPaciente(paciente);
	};

	const guardarPaciente = async (paciente) => {
		try {
			if (paciente._id) {
				try {
					const { data } = await clienteAxios.put(
						`/pacientes/${paciente._id}`,
						paciente
					);
					const pacientesActualizados = pacientes.map((pacienteState) =>
						pacienteState._id === data._id ? data : pacienteState
					);
					setPacientes(pacientesActualizados);
				} catch (error) {
					console.error("error en guardarPaciente");
					console.error(error);
				}
			} else {
				try {
					const { data } = await clienteAxios.post("/pacientes", paciente);
					const { createdAt, updatesAt, __v, ...pacienteAlmacenado } = data;
	
					setPacientes([pacienteAlmacenado, ...pacientes]);
				} catch (error) {
					console.error("error en guardarPaciente");
					console.error(error);
				}
			}
		} catch (error) {
			console.error(error);
		}finally {
			obtenerPacientes();
			setPaciente([]);
		}
	};

	const eliminarPaciente = async (id) => {
		const confirmar = confirm("¿Deseas eliminar este paciente?");

		if (confirmar) {
			try {
				await clienteAxios.delete(`/pacientes/${id}`);

				const pacientesActualizados = pacientes.filter(
					(pacienteState) => pacienteState._id !== id
				);
				setPacientes(pacientesActualizados);
			} catch (error) {
				console.error("error en eliminarPaciente");
				console.error(error);
			}
		}
	};

	return (
		<PacientesContext.Provider
			value={{
				pacientes,
				paciente,
				obtenerPacientes,
				guardarPaciente,
				editarPaciente,
				eliminarPaciente,
			}}
		>
			{children}
		</PacientesContext.Provider>
	);
};
export { PacientesProvider };

export default PacientesContext;
