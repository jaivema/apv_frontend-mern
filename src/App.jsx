import { BrowserRouter, Routes, Route } from "react-router";
import AuthLayout from "./layout/AuthLayout";
import RutaProtegida from "./layout/RutaProtegida";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import ConfirmarCuenta from "./pages/ConfirmarCuenta";
import OlvidePassword from "./pages/OlvidePassword";
import NuevoPassword from "./pages/NuevoPassword";
import AdministrarPacientes from "./pages/AdministrarPacientes";
import EditarPerfil from "./pages/EditarPerfil";
import CambiarPassword from "./pages/CambiarPassword";
import { AuthProvider } from "./context/AuthProvider";
import { PacientesProvider } from "./context/PacientesProvider";

function App() {
	return (
		<BrowserRouter>
			<AuthProvider>
				<PacientesProvider>
					<Routes>
						<Route path="/" element={<AuthLayout />}>
							<Route index element={<Login />} />
							<Route path="registro" element={<Registro />} />
							<Route path="confirmar/:token" element={<ConfirmarCuenta />} />
							<Route path="olvide-password" element={<OlvidePassword />} />
							<Route path="olvide-password/:token" element={<NuevoPassword />}
							/>
						</Route>

						<Route path="/admin" element={<RutaProtegida />}>
							<Route index element={<AdministrarPacientes />} />
							<Route path="perfil" element={<EditarPerfil />} />
							<Route path="cambiar-password" element={<CambiarPassword />} />
						</Route>
					</Routes>
				</PacientesProvider>
			</AuthProvider>
		</BrowserRouter>
	);
}

export default App;
