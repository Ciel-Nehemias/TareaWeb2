import "./estilo.css";
import Footer from "./Footer";
import Menu from "./Menu";
import Redes from "./Redes";

function Quinta()
{
    return(
        <div className="padre">
            <div className="c1">
                <h1>PAGINA 5</h1>
            </div>
            <div className="c2">
                <Menu/>
            </div>
            <div className="c3">
                <h1>"¡Feliz Navidad y Próspero Año Nuevo!"</h1>
                <img src="./public/imag7.webp" alt="" />
                <p>Que esta Navidad llene tu hogar de paz, salud y momentos sencillos pero inolvidables. Gracias por estar siempre ahí, hoy y cada día. ¡Feliz Navidad!
                    No hace falta que todo sea perfecto para que esta noche sea especial. Te deseo descanso, alegría compartida y un cierre de año lleno de calma. ¡Felices fiestas!</p>
                    <br />
                <p>Deseos para el nuevo año, Que el próximo año llegue con nuevos aprendizajes, salud para los tuyos y motivos para seguir creando nuevos recuerdos.</p>
            </div>
            <div className="c4">
                <Redes/>
            </div>
            <div className="c5">
                <Footer/>
            </div>
        </div>
    );
}
export default Quinta;