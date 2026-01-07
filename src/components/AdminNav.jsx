import { Link } from "react-router"

const AdminNav = () => {
  return (
    <nav className="flex">
        <Link to="/admin/perfil">Perfil</Link>
        <Link to="/admin/cambiar-password">Cambiar password</Link>
    </nav>
  )
}

export default AdminNav