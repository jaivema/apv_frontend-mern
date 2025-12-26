import { Outlet } from "react-router"

const AuthLayout = () => {
  return (
    <>
      <header class="mt-4">
        <h1>Administrar pacientes de Veterinaria</h1>
      </header>
      <Outlet />
    </>
  )
}

export default AuthLayout