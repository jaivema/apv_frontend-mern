import { useState } from "react";
import Alerta from "./Alerta";
import usePacientes from "../hooks/usePacientes";

const Formulario = () => {
  const [nombreMascota, setNombreMascota] = useState("");
  const [propietario, setPropietario] = useState("");
  const [emailPropietario, setEmailPropietario] = useState("");
	const [fechaAlta, setFechaAlta] = useState(
		new Date().toISOString().split("T")[0]
	);
	const [sintomas, setSintomas] = useState("");
	const [alerta, setAlerta] = useState({ msg: "", error: false });
  const { msg } = alerta;
  const { guardarPaciente } = usePacientes();

	const handleSubmit = (e) => {
		e.preventDefault();
    if (
      [mascota, propietario, emailPropietario, fechaAlta, sintomas].includes("")
		) {
			setAlerta({ msg: "Todos los campos son obligatorios", error: true });
			return;
    }

    guardarPaciente({
      nombre: nombreMascota,
      propietario,
      email: emailPropietario,
      fecha: fechaAlta,
      sintomas
    });
		limpiar();
		setAlerta({ msg: "", error: false });
	};

	const limpiar = () => {
		setMascota("");
		setPropietario("");
		setEmailPropietario("");
		setFechaAlta(new Date().toISOString().split("T")[0]);
		setSintomas("");
	};

	return (
		<>
			{msg && <Alerta alerta={alerta} />}

			<form action="#" onSubmit={handleSubmit} className="card">
				<div className="mb-5">
					<label htmlFor="nombreMascota">Nombre mascota</label>
					<input
            type="text"
						id="nombreMascota"
            name="nombre_mascota"
						placeholder="Nombre de la mascota"
						value={nombreMascota}
						onChange={(e) => setNombreMascota(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<label htmlFor="propietario">Nombre propietario</label>
					<input
            type="text"
						id="propietario"
            name="propietario"
						placeholder="Nombre del propietario"
						value={propietario}
						onChange={(e) => setPropietario(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<label htmlFor="emailPropietario">Email</label>
					<input
            type="email"
						id="emailPropietario"
            name="email_propietario"
						placeholder="Email del propietario"
						value={emailPropietario}
						onChange={(e) => setEmailPropietario(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<label htmlFor="fechaAlta">Alta</label>
					<input
						type="date"
            id="fechaAlta"
            name="fecha_alta"
						value={fechaAlta}
						onChange={(e) => setFechaAlta(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<label htmlFor="sintomas">Sintomas</label>
					<textarea
            id="sintomas"
            name="sintomas"
						placeholder="Describe los sintomas"
						className="w-full h-20"
						value={sintomas}
						onChange={(e) => setSintomas(e.target.value)}
					></textarea>
				</div>

				<div className="flex gap-2">
					<input type="submit" value="enviar" />
					<input type="reset" onClick={limpiar} value="limpiar" />
				</div>
			</form>
		</>
	);
};

export default Formulario;
