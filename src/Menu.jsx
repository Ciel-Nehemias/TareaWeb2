import { NavLink } from "react-router-dom";
import "./estilo.css";

function Menu() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to=""></NavLink>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNavAltMarkup"
                        aria-controls="navbarNavAltMarkup"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav">
                            <NavLink className="nav-link" to="/Navidad" end>Navidad</NavLink>
                            <NavLink className="nav-link" to="/Principal">Principal</NavLink>
                            <NavLink className="nav-link" to="/Segunda">Pag 2</NavLink>
                            <NavLink className="nav-link" to="/Tercera">Pag 3</NavLink>
                            <NavLink className="nav-link" to="/Cuarta">Pag 4</NavLink>
                            <NavLink className="nav-link" to="/Quinta">Pag 5</NavLink>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Menu;