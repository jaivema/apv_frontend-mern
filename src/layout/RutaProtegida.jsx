import { Outlet, Navigate } from "react-router";
import useAuth from "../hooks/useAuth";

const RutaProtegida = () => {
  const { auth, cargando } = useAuth();

	if (cargando) return <p>Cargando...</p>
	if (!auth.veterinario) return <Navigate to="/" />;

	return (
		<>
			<Outlet />
		</>
	);
};

export default RutaProtegida;
