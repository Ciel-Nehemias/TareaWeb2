import "./estilo.css";
import Footer from "./Footer";
import Menu from "./Menu";
import Redes from "./Redes";
import { useState } from "react";
function Cuarta()
{
    const [encendido, setEncendido] = useState(false);
    return(
        <div className="padre">
            <div className="c1">
                <h1>PAGINA 4</h1>
            </div>
            <div className="c2">
                <Menu/>
            </div>
            <div className="c3">
                <div className="text-center">
                    <div style={{ fontSize: "5rem" }}>
                        {encendido ? "🎄✨" : "🎄"}
                    </div>
                    <p>{encendido ? "¡Las luces están encendidas!" : "Las luces están apagadas."}</p>
                    <button onClick={() => setEncendido(!encendido)}>
                        {encendido ? "Apagar" : "Encender"}
                    </button>
                </div>
                <img src="./public/imag5.webp" alt="" /><br/>
                <br/>
                <p>FELICES FIESTAS !!!</p>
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
export default Cuarta;