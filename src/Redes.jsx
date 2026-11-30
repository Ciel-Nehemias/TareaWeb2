import React from 'react';

function Redes() {
    return (
        <div className="c4">
        <h3>Sección de redes sociales</h3><br/>
        <p>
            Conecta y comparte. Sígueme para ver más proyectos, diseños y novedades de fin de año:
        </p><br/>
        <ul className="redes-lista">
            <li>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
                <img src="./public/github.webp" alt="GitHub" className="icono-red" />
                <span>GitHub</span>
            </a>
            </li><br/>
            <li>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                <img src="./public/instagram.webp" alt="Instagram" className="icono-red" />
                <span>Instagram</span>
            </a>
            </li><br/>
            <li>
            <a href="https://facebook.com/" target="_blank" rel="noreferrer">
                <img src="./public/facebook.webp" alt="Facebook" className="icono-red" />
                <span>Facebook</span>
            </a>
            </li><br/>
            <li>
            <a href="https://youtube.com/" target="_blank" rel="noreferrer">
                <img src="./public/you_tube.webp" alt="YouTube" className="icono-red" />
                <span>YouTube</span>
            </a>
            </li><br/>
        </ul>
        </div>
    );
}

export default Redes;