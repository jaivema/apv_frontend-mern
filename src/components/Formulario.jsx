import { useEffect, useState } from "react";
import Alerta from "./Alerta";
import usePacientes from "../hooks/usePacientes";

const Formulario = () => {
	const [id, setId] = useState(null);
  const [nombreMascota, setNombreMascota] = useState("");
  const [propietario, setPropietario] = useState("");
  const [emailPropietario, setEmailPropietario] = useState("");
	const [fechaAlta, setFechaAlta] = useState(
		new Date().toISOString().split("T")[0]
	);
	const [sintomas, setSintomas] = useState("");
	const [alerta, setAlerta] = useState({ msg: "", error: false });
  const { msg } = alerta;
  const { guardarPaciente, paciente } = usePacientes();

	useEffect(() => {
		if (paciente._id) {
			setId(paciente._id);
			setNombreMascota(paciente.nombre);
			setPropietario(paciente.propietario);
			setEmailPropietario(paciente.email);
			const fecha = new Date(paciente.fecha).toISOString().split("T")[0];
			setFechaAlta(fecha);
			setSintomas(paciente.sintomas);
		}
	},[paciente]);
	
	const handleSubmit = (e) => {
		e.preventDefault();
    if (
      [nombreMascota, propietario, emailPropietario, fechaAlta, sintomas].includes("")
		) {
			setAlerta({ msg: "Todos los campos son obligatorios", error: true });
			return;
		}
		
		guardarPaciente({
			_id: id,
      nombre: nombreMascota,
      propietario,
      email: emailPropietario,
      fecha: fechaAlta,
      sintomas
    });
		
		limpiar();
		setAlerta({ msg: "Guardado correctamente", error: false });
	};

	const limpiar = () => {
		setId(null);
		setNombreMascota("");
		setPropietario("");
		setEmailPropietario("");
		setFechaAlta(new Date().toISOString().split("T")[0]);
		setSintomas("");
	};

	return (
		<>
			{msg && <Alerta alerta={alerta} />}

			<form onSubmit={handleSubmit} className="card">
				<div className="mb-5">
					<input
            type="text"
            name="nombre_	mascota"
						placeholder="Nombre de la mascota"
						value={nombreMascota}
						onChange={(e) => setNombreMascota(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<input
            type="text"
            name="propietario"
						placeholder="Nombre del propietario"
						value={propietario}
						onChange={(e) => setPropietario(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<input
            type="email"
            name="email_propietario"
						placeholder="Email del propietario"
						autoComplete="off"
						value={emailPropietario}
						onChange={(e) => setEmailPropietario(e.target.value)}
					/>
				</div>
				<div className="mb-5">
					<label htmlFor="fechaAlta">fecha de alta</label>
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
						autoComplete="off"
						value={sintomas}
						onChange={(e) => setSintomas(e.target.value)}
					></textarea>
				</div>

				<div className="flex gap-2">
					<input type="submit" value={id ? "actualizar" : "enviar"} />
					<input type="reset" onClick={limpiar} value="limpiar" />
				</div>
			</form>
		</>
	);
};

export default Formulario;
