import { useEffect } from "react";
import usePacientes from "../hooks/usePacientes";
import Paciente from "./Paciente";

const ListadoPacientes = () => {
	const { pacientes, obtenerPacientes } = usePacientes();

	useEffect(() => {
		obtenerPacientes();
	}, []);

	return (
		<>
			{pacientes?.length ? (
				<>
					<h2 className="text-center p-4 text-xl">Listado pacientes</h2>
          {pacientes.map((paciente) => (
            <Paciente
              key={paciente._id}
              paciente={paciente}
            />
          ))}
				</>
			) : (
				<h2 className="text-center">Sin pacientes en el listado</h2>
			)}
		</>
	);
};

export default ListadoPacientes;
