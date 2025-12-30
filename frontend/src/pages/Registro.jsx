import { Link } from "react-router";

const Registro = () => {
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
					<form action="#">
						<div className="pb-5">
							<label htmlFor="email">nombre</label>
							<input
								id="nombre"
								type="text"
								name="nombre"
								placeholder="Nombre de registro"
								autoComplete="false"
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
							/>
						</div>
						<div className="pb-5">
							<label htmlFor="repeat-password">repetir password</label>
							<input
								id="repeat-password"
								type="password"
								name="repeat-password"
								placeholder="Repite la palabra clave"
								autoComplete="false"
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
