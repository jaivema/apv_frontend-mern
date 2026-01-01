import { Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const RutaProtegida = () => {
  const { auth } = useAuth();

	return (
		<>
      <h1>Hola de nuevo {auth.veterinario.nombre}</h1>
			<Outlet />
		</>
	);
};

export default RutaProtegida;
