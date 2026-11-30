import "./estilo.css";
import Footer from "./Footer";
import Menu from "./Menu";
import Redes from "./Redes";
function Navidad()
{
    return(
        <div className="padre">
            <div className="c1">
                <h1>FELIZ NAVIDAD</h1>
            </div>
            <div className="c2">
                <Menu/>
            </div>
            <div className="c3">
                <h1>FELIZ NAVIDAD</h1>
                <img src="./public/imag8.webp" alt="" />
                <h2>HISTORIA DE NAVIDAD</h2>
                <p>Origen real: Nació de San Nicolás de Mira, un obispo generoso del siglo III–IV conocido por ayudar en secreto a personas necesitadas.<br/>
                    Transformación en Europa: Su fama creció con los siglos y se mezcló con tradiciones invernales y figuras como Sinterklaas.<br/>
                    Imagen moderna: Al llegar a América y pasar por la literatura y la cultura popular, adoptó su aspecto actual (traje rojo, barba blanca, trineo y regalos en Nochebuena) y el nombre de Papá Noel o Santa Claus.</p><br/>
                <p className="Comen">
                    Que esta Navidad llene tu hogar de paz, salud y momentos sencillos pero inolvidables.
                    Gracias por estar siempre ahí, hoy y cada día. ¡Feliz Navidad! No hace falta que todo
                    sea perfecto para que esta noche sea especial. Te deseo descanso, alegría compartida
                    y un cierre de año lleno de calma. ¡Felices fiestas!
                </p>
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
export default Navidad;