import { Link } from "react-router";

const OlvidePassword = () => {
	return (
		<>
			<section className="title-page">
				<h1>
					Recupera tu <span className="highlight">acceso</span> y no pierdas{" "}
					<span className="highlight">tu cuenta</span>
				</h1>
			</section>
			<section className="form">
				<div className="card">
					<form action="#">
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
						<div className="pb-5 pt-5">
							<input type="submit" value="enviar instrucciones" />
						</div>
					</form>
					<nav>
						<Link to="/">
							<p>Ya estás registrado?</p>{" "}
							<p>
								<span className="highlight">Inicia sesión</span>
							</p>
						</Link>
						<Link to="/registro">
							<p>No tienes una cuenta?</p>{" "}
							<span className="highlight">Regístrate</span>
						</Link>
					</nav>
				</div>
			</section>
		</>
	);
};

export default OlvidePassword;
