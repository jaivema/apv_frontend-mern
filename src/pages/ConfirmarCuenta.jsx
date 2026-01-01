import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import clienteAxios from "../config/axios";
import Alerta from "../components/Alerta";

const ConfirmarCuenta = () => {
	const [cuentaConfirmada, setCuentaConfirmada] = useState(false);
	const [cargando, setCargando] = useState(true);
	const [alerta, setAlerta] = useState({ msg: "", error: false });
	const params = useParams();
	const { token } = params;

	useEffect(() => {
		const confirmarCuenta = async () => {
			try {
				const url = `/veterinarios/confirmar/${token}`;
				const { data } = await clienteAxios(url);

				setCuentaConfirmada(true);
				setAlerta({
					msg: "Cuenta confirmada exitosamente",
					error: false,
				});
			} catch (error) {
				setAlerta({
					msg: Object.values(error.response.data).toString(),
					error: true,
				});
				console.log(error);
			}
			setCargando(false);
		};
		confirmarCuenta();
	}, []);

	const { msg } = alerta;
	return (
		<>
			<section className="title-page">
				<h1>
					<span className="highlight">Confirma </span>tu cuenta y administra{" "}
					<span className="highlight">tus pacientes</span>
				</h1>
			</section>
			<section>
        <div className="card">
          {!cargando && <Alerta alerta={alerta} />}
				{cuentaConfirmada && (
          <nav>
						<Link to="/">
							<h1 className="highlight">Iniciar sesión</h1>
						</Link>
					</nav>
				)}
        </div>
			</section>
		</>
	);
};

export default ConfirmarCuenta;
