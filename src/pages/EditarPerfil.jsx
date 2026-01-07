import { useEffect, useState } from "react";
import AdminNav from "../components/AdminNav";
import useAuth from "../hooks/useAuth";
import Alerta from "../components/Alerta";

const EditarPerfil = () => {
	const { auth, actualizarPerfil } = useAuth();
  const [perfil, setPerfil] = useState({
    perfil: {
      nombre: auth.veterinario.nombre,
      email: auth.veterinario.email,
  }});
	const [alerta, setAlerta] = useState({ msg: "", error: false });
	const { msg } = alerta;

  useEffect(() => {
    onReset();
	}, [auth]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		const { nombre, email } = perfil;
		if ([nombre, email].includes("")) {
			setAlerta({ msg: "Nombre y email son obligatorios", error: true });
			return;
		}
		const resultado = await actualizarPerfil(perfil);
		setAlerta(resultado);
	};

	const onReset = () => {
    const { nombre, email, web, _id } = auth.veterinario;
    setPerfil({nombre, email, web, _id});
	};

	return (
		<>
			<div className="fflex flex-col md:w-1/2 lg:w-2/5">
				<h1>Editar perfil</h1>
				<p>
					Modifica tu <span className="highlight">información</span>
				</p>
				<AdminNav />
			</div>
			<div className="md:w-1/2 lg:w-3/5">
				<div>
					{msg && <Alerta alerta={alerta} />}

					<form className="card" onSubmit={handleSubmit}>
						<div className="mb-5">
							<label htmlFor="nombre">Nombre</label>
							<input
								type="text"
								id="nombre"
								name="nombre"
								autoComplete="on"
								value={perfil.nombre || ""}
								onChange={(e) =>
									setPerfil({ ...perfil, [e.target.name]: e.target.value })
								}
							/>
						</div>
						<div className="mb-5">
							<label htmlFor="web">sitio web</label>
							<input
								type="url"
								id="web"
								name="web"
								autoComplete="on"
								value={perfil.web || ""}
								onChange={(e) =>
									setPerfil({ ...perfil, [e.target.name]: e.target.value })
								}
							/>
						</div>
						<div className="mb-5">
							<label htmlFor="telefono">Telefono</label>
							<input
								type="tel"
								id="telefono"
								name="telefono"
								autoComplete="on"
								value={perfil.telefono || ""}
								onChange={(e) =>
									setPerfil({ ...perfil, [e.target.name]: e.target.value })
								}
							/>
						</div>
						<div className="mb-5">
							<label htmlFor="email">email</label>
							<input
								type="email"
								id="email"
								name="email"
								autoComplete="on"
								value={perfil.email || ""}
								onChange={(e) =>
									setPerfil({ ...perfil, [e.target.name]: e.target.value })
								}
							/>
						</div>
						<div className="flex gap-2">
							<input type="submit" value="guardar cambios" />
							<input type="reset" onClick={onReset} value="reset" />
						</div>
					</form>
				</div>
			</div>
		</>
	);
};

export default EditarPerfil;
