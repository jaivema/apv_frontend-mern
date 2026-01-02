import { Link } from "react-router";
import { useState } from "react";
import clienteAxios from "../config/axios";
import Alerta from "../components/Alerta";

const Registro = () => {
	const [nombre, setNombre] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [repetirPassword, setRepetirPassword] = useState("");

	const [alerta, setAlerta] = useState({ msg: "", error: false });

	const validaciones = () => {
		if ([nombre, email, password, repetirPassword].includes("")) {
			setAlerta({ msg: "Todos los campos son obligatorios", error: true });
			return;
		}
		if (password !== repetirPassword) {
			setAlerta({ msg: "Las palabras clave no son iguales", error: true });
			return;
		}
		if (password.length < 6) {
			setAlerta({
				msg: "Palabra clave muy corta, mínimo 6 carácteres",
				error: true,
			});
			return;
		}
	};

	const reiniciaFormulario = () => {
		setNombre("");
		setEmail("");
		setPassword("");
		setRepetirPassword("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		validaciones();
		try {
			const url = `/veterinarios/registro`
			await clienteAxios.post(url, {
				nombre,
				email,
				password,
			});

			setAlerta({ msg: "Cuenta creada exitosamente, revisa tu correo", error: false });

			reiniciaFormulario();
		} catch (error) {
			setAlerta({
				msg: Object.values(error.response.data).toString(),
				error: true,
			});
			console.error(error);
		}
	};

	const { msg } = alerta;

	return (
		<>
			<section className="title-page">
				<h1>
					Crea tu cuenta y administra{" "}
					<span className="highlight">tus pacientes</span>
				</h1>
			</section>
			<section className="form">
				<div className="card">
					{msg && <Alerta alerta={alerta} />}

					<form action="#" onSubmit={handleSubmit}>
						<div className="pb-5">
							<label htmlFor="nombre">nombre</label>
							<input
								type="text"
								id="nombre"
								name="nombre"
								placeholder="Nombre de registro"
								autoComplete="false"
								value={nombre}
								onChange={(e) => setNombre(e.target.value)}
								onClick={(e) => e.preventDefault()}
							/>
						</div>
						<div className="pb-5">
							<label htmlFor="email">email</label>
							<input
								type="email"
								id="email"
								name="email"
								placeholder="Email de registro"
								autoComplete="false"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
						</div>
						<div className="pb-5">
							<label htmlFor="password">password</label>
							<input
								type="password"
								id="password"
								name="password"
								placeholder="Palabra clave"
								autoComplete="false"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
						</div>
						<div className="pb-5">
							<label htmlFor="repeat-password">repetir password</label>
							<input
								type="password"
								id="repeat-password"
								name="repetir-password"
								placeholder="Repite la palabra clave"
								autoComplete="false"
								value={repetirPassword}
								onChange={(e) => setRepetirPassword(e.target.value)}
							/>
						</div>
						<div className="pb-5 pt-5">
							<input type="submit" value="crear cuenta" />
						</div>
						<nav>
							<Link to="/">
								<p>Ya estás registrado?</p>
								<p className="highlight">Inicia sesión</p>
							</Link>
							<Link to="/olvide-password">
								<p>Olvidé mi password</p>
							</Link>
						</nav>
					</form>
				</div>
			</section>
		</>
	);
};

export default Registro;
