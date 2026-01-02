import { useState } from "react";
import Formulario from "../components/Formulario";
import ListadoPacientes from "../components/ListadoPacientes";

const AdministrarPacientes = () => {
	const [mostrarFormulario, setMostrarFormulario] = useState(false);
	return (
		<>
			<div className="flex flex-col md:w-1/2 lg:w-2/5">
				<h1 className={`${mostrarFormulario ? "hidden" : "block"} `}>
					Añade pacientes y <span className="highlight">adminístralos</span>
				</h1>
				<button
					type="button"
					className="btn"
					onClick={() => setMostrarFormulario(!mostrarFormulario)}
				>
					{mostrarFormulario ? "cerrar formulario" : "nuevo paciente"}
				</button>
				<div className={`${mostrarFormulario ? "block" : "hidden"} `}>
					<Formulario />
				</div>
			</div>
			<div className="md:w-1/2 lg:w-3/5">
				<ListadoPacientes />
			</div>
		</>
	);
};

export default AdministrarPacientes;
