import { Link, useNavigate } from "react-router";
import {useState} from "react";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

const Login = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [alerta, setAlerta] = useState({ msg: '', error: false });
	const { msg } = alerta;
	const {autenticarUsuario} = useAuth();
	const navigate = useNavigate();

	const handleSubmit = async e => {
		e.preventDefault();
		if([email, password].includes('')) {
			setAlerta({ msg: 'Todos los campos son obligatorios', error: true });
			return;
		}
		try {
			const { data } = await clienteAxios.post('/veterinarios/login', { email, password });
			localStorage.setItem('token', data.token);
			await autenticarUsuario();
			navigate('/admin');
		} catch (error) {
			setAlerta({ msg: error.response.data.msg, error: true });
		}
	}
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
					{msg && <Alerta alerta={alerta} />}
					<form action="#" onSubmit={handleSubmit}>
						<div className="pb-5">
							<label htmlFor="email">email</label>
							<input
								id="email"
								type="text"
								name="email"
								placeholder="Email de registro"
								autoComplete="false"
								value={email}
								onChange={e => setEmail(e.target.value)}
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
								onChange={e => setPassword(e.target.value)}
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
