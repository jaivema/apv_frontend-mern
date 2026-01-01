import { useState } from "react";
import { Link } from "react-router";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

const OlvidePassword = () => {
	const [email, setEmail] = useState('');
	const [alerta, setAlerta] = useState({msg: '', error: false});
	const { msg } = alerta;
	const { auth } = useAuth();

	const handleSubmit = async e => {
		e.preventDefault();

		if (email === '') {
			setAlerta({ msg: 'El email es obligatorio', error: true });
			return;
		}
		try {
			const { data } = await clienteAxios.post('/veterinarios/olvide-password', { email });
			setAlerta({ msg: data.msg, error: false });
		} catch (error) {
			setAlerta({ msg: error.response.data.msg, error: true });
		}
	}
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

					{msg && <Alerta alerta={alerta} />}

					<form action="#"
						onSubmit={handleSubmit}
					>
						<div className="pb-5">
							<label htmlFor="email">email</label>
							<input
								id="email"
								type="text"
								name="email"
								placeholder="Email de registro"
								autoComplete="true"
								required
								value={email}
								onChange={e => setEmail(e.target.value)}
							/>
						</div>
						<div className="pb-5 pt-5">
							<input type="submit" value="enviar instrucciones" />
						</div>
					</form>
					<nav>
						<Link to="/">
							<p>Ya estás registrado?</p>
							<p className="highlight">Inicia sesión</p>
						</Link>
						<Link to="/registro">
							<p>No tienes una cuenta?</p>
							<p className="highlight">Regístrate</p>
						</Link>
					</nav>
				</div>
			</section>
		</>
	);
};

export default OlvidePassword;
