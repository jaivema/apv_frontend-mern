import { Outlet, Navigate } from "react-router";
import useAuth from "../hooks/useAuth";
import Header from "../components/Header";
import Footer from "../components/Footer";

const RutaProtegida = () => {
	const { auth, cargando } = useAuth();

	if (cargando) return <p>Cargando...</p>;
	if (!auth.veterinario) return <Navigate to="/" />;

	return (
		<main>
			<Header />
			<div className="mx-5 gap-10 lg:grid lg:grid-cols-2">
				<Outlet />
			</div>
			<Footer />
		</main>
	);
};

export default RutaProtegida;
