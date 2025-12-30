import { Link } from "react-router";
import { useState } from "react";

const Registro = () => {
	const [nombre, setNombre] = useState();
	const [email, setEmail] = useState();
	const [password, setPassword] = useState();
	const [repetirPassword, setRepetirPassword] = useState();

	const handleSubmit = e => {
		e.preventDefault();
		if ([
			nombre,
			email,
			password,
			repetirPassword
		].includes("")) {
			console.error("Todos los campos son obligatorios");
			return
		}

		if (password !== repetirPassword) {
			console.error("Los password no son iguales");
			return
		}
		if (password.length < 6) {
			console.error("El password es muy corto, mínimo 6 carácteres");
			return
		}
	};
	return (
		<>
			<section className="title-page">
				<h1>
					Crea tu cuenta y administra{" "}
					<span className="text-orange-600">tus pacientes</span>
				</h1>
			</section>
			<section className="form">
				<div className="card">
					<form action="#"
						onClick={handleSubmit}
					>
						<div className="pb-5">
							<label htmlFor="email">nombre</label>
							<input
								id="nombre"
								type="text"
								name="nombre"
								placeholder="Nombre de registro"
								autoComplete="false"
								value={nombre}
								onChange={(e) => setNombre(e.target.value)}
							/>
						</div>
						<div className="pb-5">
							<label htmlFor="email">email</label>
							<input
								id="email"
								type="text"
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
								id="password"
								type="password"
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
								id="repeat-password"
								type="password"
								name="repetir-password"
								placeholder="Repite la palabra clave"
								autoComplete="false"
								value={repetirPassword}
								onChange={(e) => setRepetirPassword(e.target.value)}
							/>
						</div>
						<div className="pb-5 pt-5">
							<input type="submit" value="inicia sesión" />
						</div>
						<nav>
							<Link to="/">
								<p>Ya estás registrado?</p> <p>Inicia sesión</p>
							</Link>
							<Link to="/olvide-password">Olvidé mi password</Link>
						</nav>
					</form>
				</div>
			</section>
		</>
	);
};

export default Registro;
