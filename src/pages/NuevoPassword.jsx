import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

const NuevoPassword = () => {
	const [nuevoPassword, setNuevoPassword] = useState("");
	const [repetirNuevoPassword, setRepetirNuevoPassword] = useState("");
	const [alerta, setAlerta] = useState({ msg: "", error: false });
	const [tokenValido, setTokenValido] = useState(false);
	const [passwordModificado, setPasswordModificado] = useState(false);

	const params = useParams();
	const { token } = params;
	const { msg } = alerta;

	useEffect(() => {
		const comprobarToken = async () => {
			try {
				await clienteAxios(`/veterinarios/olvide-password/${token}`);
				setAlerta({ msg: "Escribe tu nueva palabra clave", error: false });
				setTokenValido(true);
			} catch (error) {
				setAlerta({
					msg: Object.values(error.response.data).toString(),
					error: true,
				});
				console.log(error);
			}
		};
		comprobarToken();
	}, []);

	const validaciones = () => {
		if (nuevoPassword !== repetirNuevoPassword) {
			setAlerta({ msg: "Las palabras clave no son iguales", error: true });
			return;
		}
		if (nuevoPassword.length < 6) {
			setAlerta({
				msg: "Palabra clave muy corta, mínimo 6 carácteres",
				error: true,
			});
			return;
		}
	};
	const reiniciaFormulario = () => {
		setNuevoPassword("");
		setRepetirNuevoPassword("");
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		validaciones();
		try {
			const url = `/veterinarios/olvide-password/${token}`;
			await clienteAxios.post(url, {
				password: nuevoPassword,
			});
			setPasswordModificado(true);
			setAlerta({
				msg: "Nuevo password modificado correctamente",
				error: false,
			});

			reiniciaFormulario();
		} catch (error) {
			setAlerta({
				msg: Object.values(error.response.data).toString(),
				error: true,
			});
			console.error(error);
		}
	};
	return (
		<>
			<section className="title-page">
				<h1>
					Reestablece tu <span className="highlight">palabra clave</span> y no
					pierdas acceso a <span className="highlight">tus pacientes</span>
				</h1>
			</section>
			<section className="form">
				<div className="card">
					<form action="#" onSubmit={handleSubmit}>
						{msg && <Alerta alerta={alerta} />}
						{tokenValido && (
							<>
								<div className="pb-5">
									<label htmlFor="password">password</label>
									<input
										id="password"
										type="password"
										name="password"
										placeholder="Palabra clave"
										autoComplete="false"
										value={nuevoPassword}
										onChange={(e) => setNuevoPassword(e.target.value)}
									/>
								</div>
								<div className="pb-5">
									<label htmlFor="repeat-password">repetir password</label>
									<input
										id="repeat-password"
										type="password"
										name="repetir-password"
										placeholder="Repite la palabra clave"
										autoComplete="false"
										value={repetirNuevoPassword}
										onChange={(e) => setRepetirNuevoPassword(e.target.value)}
									/>
								</div>
								<div className="pb-5">
									<input type="submit" value="Guardar nuevo password" />
								</div>
								{passwordModificado && (
									<nav>
										<Link to="/">
											<p className="highlight">Inicia sesión</p>
										</Link>
									</nav>
								)}
							</>
						)}
					</form>
				</div>
			</section>
		</>
	);
};

export default NuevoPassword;
