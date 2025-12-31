import { BrowserRouter, Routes, Route } from 'react-router'
import AuthLayout from './layout/AuthLayout'
import Login from './pages/Login'
import Registro from './pages/Registro'
import ConfirmarCuenta from './pages/ConfirmarCuenta'
import OlvidePassword from './pages/OlvidePassword'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthLayout />}>
          <Route index element={<Login />} />
          <Route path="registro" element={<Registro />} />
          <Route path="confirmar/:token" element={<ConfirmarCuenta />} />
          <Route path="olvide-password" element={<OlvidePassword />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
