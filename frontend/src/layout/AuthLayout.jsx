import { Outlet } from "react-router";

const AuthLayout = () => {
	return (
		<>
			<main>
				<header className="p-4 bg-gray-300">
					<p>Administrar pacientes de Veterinaria</p>
				</header>
				<div className="mx-5 gap-10 md:grid md:grid-cols-2">
					<Outlet />
				</div>
				<footer className="p-10 bg-gray-300 text-center">
					<p>
						2025 Todos los derechos reservados -{" "}
						<span className="font-bold">APV</span>
					</p>
				</footer>
			</main>
		</>
	);
};

export default AuthLayout;
