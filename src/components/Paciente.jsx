import usePacientes from "../hooks/usePacientes";

const Paciente = ({ paciente }) => {
	const { editarPaciente, eliminarPaciente } = usePacientes();
	const { _id, nombre, propietario, email, fecha, sintomas } = paciente;
  const formatearFecha = (fecha) => {
    const formato = new Date(fecha);
    return formato.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
  }

	return (
		<>
      <ul className="card listado-datos">
        <li>
					<p className="text-xs">
						<span className="clave">id: </span>
						{_id}
					</p>
				</li>
				<li>
					<p>
						<span className="clave">Mascota: </span>
						{nombre}
					</p>
				</li>
				<li>
					<p>
						<span className="clave">Propietario: </span>
						{propietario}
					</p>
				</li>
				<li>
					<p>
						<span className="clave">Email: </span>
						{email}
					</p>
				</li>
				<li>
					<p>
						<span className="clave">Fecha Alta: </span>
						{formatearFecha(fecha)}
					</p>
				</li>
				<li>
					<p>
						<span className="clave">Sintomas: </span>
						{sintomas}
					</p>
        </li>
        <li className="flex justify-evenly mt-5">
          <button type="button" className="text-green-800 px-2" onClick= {()=> editarPaciente(paciente)}>Editar</button>
          <button type="button" className="text-red-800" onClick={() => eliminarPaciente(paciente._id)}>Eliminar</button>
        </li>
      </ul>
		</>
	);
};

export default Paciente;
