import { createContext, useState } from "react";
import clienteAxios from "../config/axios";

const PacientesContext = createContext();
const PacientesProvider = ({ children }) => {
	const [pacientes, setPacientes] = useState([]);
	const [paciente, setPaciente] = useState([]);

	const obtenerPacientes = async () => {
		try {
			const token = localStorage.getItem("token");

			if (!token) return;
			const config = {
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
			};
			const { data } = await clienteAxios("/pacientes", config);

			setPacientes(data);
		} catch (error) {
			console.error(error);
		}
	};

	const editarPaciente = (paciente) => {
		return setPaciente(paciente);
	};

	const guardarPaciente = async (paciente) => {
		const token = localStorage.getItem("token");
		const config = {
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
			},
		};
		if (paciente._id) {
			try {
				const { data } = await clienteAxios.put(
					`/pacientes/${paciente._id}`,
					paciente,
					config
				);
				const pacientesActualizados = pacientes.map((pacienteState) =>
					pacienteState._id === data._id ? data : pacienteState
				);
				setPacientes(pacientesActualizados);
			} catch (error) {}
		} else {
			try {
				const { data } = await clienteAxios.post(
					"/pacientes",
					paciente,
					config
				);
				const { createdAt, updatesAt, __v, ...pacienteAlmacenado } = data;

				setPacientes([pacienteAlmacenado, ...pacientes]);
			} catch (error) {
				console.log("error en guardarPaciente");
				console.log(error);
			}
		}
	};

	const eliminarPaciente = async id => {
    const confirmar = confirm("¿Deseas eliminar este paciente?");
    
		if (confirmar) {
			try {
				const token = localStorage.getItem("token");
				const config = {
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
        };
        await clienteAxios.delete(
          `/pacientes/${id}`,
          config);

				const pacientesActualizados = pacientes.filter(
					(pacienteState) => pacienteState._id !== id
				);
				setPacientes(pacientesActualizados);
      } catch (error) {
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
