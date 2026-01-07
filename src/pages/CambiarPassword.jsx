import AdminNav from "../components/AdminNav";
import useAuth from "../hooks/useAuth";
import { useState } from "react";
import Alerta from "../components/Alerta";

const CambiarPassword = () => {
	const [password, setPassword] = useState({ pwd_actual: "", pwd_nuevo: "" });
	const [alerta, setAlerta] = useState({ msg: "", error: false });
	const { msg } = alerta;
	const { actualizarPwd } = useAuth();

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (Object.values(password).some((val) => val === "")) {
			setAlerta({ msg: "Todos los campos son obligatorios", error: true });
			return;
		}
		if (password.pwd_nuevo < 6) {
			setAlerta({
				msg: "Palabra clave muy corta, mínimo 6 carácteres",
				error: true,
			});
			return;
		}
		const respuesta = await actualizarPwd(password);
		setAlerta(respuesta);
	};

	return (
		<>
			<div className="fflex flex-col md:w-1/2 lg:w-2/5">
				<h1>Editar perfil</h1>
				<p>
					Cambia tu <span className="highlight">password</span>
				</p>
				<AdminNav />
			</div>
			<div className="md:w-1/2 lg:w-3/5">
				<div>
					{msg && <Alerta alerta={alerta} />}

					<form className="card" onSubmit={handleSubmit}>
						<div className="pb-5">
							<label htmlFor="password-actual">password actual</label>
							<input
								id="password-actual"
								type="password"
								name="pwd_actual"
								autoComplete="off"
								onChange={(e) =>
									setPassword({
										...password,
										[e.target.name]: e.target.value,
									})
								}
							/>
						</div>
						<div className="pb-5">
							<label htmlFor="password-nuevo">password nuevo</label>
							<input
								id="password-nuevo"
								type="password"
								name="pwd_nuevo"
								autoComplete="off"
								onChange={(e) =>
									setPassword({
										...password,
										[e.target.name]: e.target.value,
									})
								}
							/>
						</div>
						<div className="flex gap-2">
							<input type="submit" value="actualizar password" />
						</div>
					</form>
				</div>
			</div>
		</>
	);
};

export default CambiarPassword;
