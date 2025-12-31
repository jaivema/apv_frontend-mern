import { Outlet } from "react-router";

const AuthLayout = () => {
	return (
		<>
			<main>
				<header className="p-4">
					<p>Administrar pacientes de Veterinaria</p>
				</header>
				<div className="mx-5 gap-10 lg:grid lg:grid-cols-2">
					<Outlet />
				</div>
				<footer className="">
					<p>
						2025 -{" "}
						<span className="font-bold">APV</span>
					</p>
				</footer>
			</main>
		</>
	);
};

export default AuthLayout;
