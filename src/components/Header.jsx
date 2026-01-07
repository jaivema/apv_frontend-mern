import { Link } from "react-router";
import useAuth from "../hooks/useAuth";


const Header = () => {
  const {auth, cerrarSesion } = useAuth();

	return (
		<header>
			<div className="container mx-auto justify-between items-center flex flex-col md:flex-row">
				<p>
					Administrador de <span className="highlight">pacientes</span> | <span>{auth.veterinario.nombre}</span>
				</p>
				<nav>
					<Link to="/admin">pacientes</Link>
					<Link to="/admin/perfil">perfil</Link>
					<button type="button" className="text-xs uppercase" onClick={cerrarSesion}>cerrar sesión</button>
				</nav>
			</div>
		</header>
	);
};

export default Header;
