import usePacientes from "../hooks/usePacientes";

const ListadoPacientes = () => {
	const { pacientes } = usePacientes();

	return (
		<>
			{pacientes?.length ? (
				<>
					<h2 className="text-center">Listado pacientes</h2>
					{pacientes?.map((paciente) => (
						<p key={paciente._id}>{paciente.nombre}</p>
					))}
				</>
			) : (
				<h2 className="text-center">Sin pacientes en el listado</h2>
			)}
		</>
	);
};

export default ListadoPacientes;
