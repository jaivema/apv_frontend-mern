import useAuth from "../hooks/useAuth";

const AdministrarPacientes = () => {
  const { auth } = useAuth();

  return (
    <>
      <h1>Hola de nuevo {auth.veterinario.nombre}</h1>
			<div>Administrar Pacientes</div>
		</>
	);
};

export default AdministrarPacientes;
