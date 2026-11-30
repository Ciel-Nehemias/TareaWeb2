import "./estilo.css";
import Footer from "./Footer";
import Menu from "./Menu";
import Redes from "./Redes";
function Tercera()
{
    return(
        <div className="padre">
            <div className="c1">
                <h1>PAGINA 3</h1>
            </div>
            <div className="c2">
                <Menu/>
            </div>
            <div className="c3">
                <div className="container text-center">
                    <div className="row">
                        <div className="col">
                        <img src="/Imag1.webp" alt="" height={"250px"} width={"250px"}/>
                        </div>
                        <div className="col">
                        <img src="/imag2.webp" alt="" height={"250px"} width={"250px"}/>
                        </div>
                        <div className="col">
                        <img src="/imag3.webp" alt="" height={"250px"} width={"250px"}/>
                        </div>
                        <div className="col">
                        <img src="/imag4.webp" alt="" height={"250px"} width={"250px"}/>
                        </div>
                        <div className="col">
                        <img src="/imag5.webp" alt="" height={"250px"} width={"250px"}/>
                        </div>
                        <div className="col">
                        <img src="/imag6.webp" alt="" height={"250px"} width={"250px"}/>
                        </div>
                    </div>
                </div>
                <br/>
                <p>FELICES FIESTAS!!!</p>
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
export default Tercera;