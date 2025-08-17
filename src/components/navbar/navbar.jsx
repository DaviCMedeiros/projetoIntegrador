import './navbar.css'
import logo from '../../assets/logo.png'

export function Navbar() {
  return (
    <header>
        <nav>
            <img src= { logo } alt="logo" id='logo'/>
            <ul id="navbar">
                <li><a href="/">Dispositivos</a></li>
                <li><a href="/">Serviços</a></li>
                <li><a href="/">Cadastre-se</a></li>
            </ul>
        </nav>
    </header>
  )
}