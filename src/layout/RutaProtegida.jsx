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
			<div className="container mx-auto flex flex-col gap-10 md:flex-row">
				<Outlet />
			</div>
			<Footer />
		</main>
	);
};

export default RutaProtegida;
