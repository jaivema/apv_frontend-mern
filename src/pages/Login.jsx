import { Link } from "react-router";

const Login = () => {
	return (
		<>
			<section className="title-page">
				<h1>
					Inicia sesión y administra{" "}
					<span className="text-orange-600">tus pacientes</span>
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
						<div className="pb-5 pt-5">
							<input type="submit" value="inicia sesión" />
						</div>
					</form>
					<nav>
						<Link to="/registro">Crea una cuenta</Link>
						<Link to="/olvide-password">Olvidé mi password</Link>
					</nav>
				</div>
			</section>
		</>
	);
};

export default Login;
