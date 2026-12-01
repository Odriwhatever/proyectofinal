import { Link } from 'react-router-dom';

function Menu() {
    return (
        <div>
            <ul className="nav nav-tabs">
                <li className="nav-item">
                    <Link className="nav-link" to="/pag0">
                        Bienvenida
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link" to="/pag1">
                        Tradiciones
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link" to="/pag2">
                        Galería
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link" to="/pag3">
                        Cuenta regresiva
                    </Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link" to="/pag4">
                        Sorpresa
                    </Link>
                </li>
            </ul>
        </div>
    );
}export default Menu;