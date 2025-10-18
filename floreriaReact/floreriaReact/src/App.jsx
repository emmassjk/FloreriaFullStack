import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { Home } from './pages/Home/Home'
import { Admin } from './pages/Admin/Admin'
import { Login } from './pages/Login/Login'
import { Contacto } from './pages/Contacto/Contacto'
import { Inventario } from './pages/Inventario/Inventario'
import { CrearProducto } from './componentes/CrearProd/CrearProducto'

function App() {
  

  return (
    <Router>
      <Routes>
        <Route path='/' element= {<Home />} />
        <Route path='/admin' element= {<Admin />} />
        <Route path='/login' element= {<Login />} />
        <Route path='/contacto' element= {<Contacto />} />
        <Route path='/inventario' element= {<Inventario/>} />
        <Route path='/crear-producto' element= {<CrearProducto/>} />
      </Routes>
    </Router>
    
  )
}

export default App
