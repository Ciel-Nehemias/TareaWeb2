import "./estilo.css";
import Footer from "./Footer";
import Menu from "./Menu";
import Redes from "./Redes";

function Segunda()
{
    return(
        <div className="padre">
            <div className="c1">
                <h1>PAGINA 2</h1>
            </div>
            <div className="c2">
                <Menu/>
            </div>
            <div className="c3">
                <div id="carouselExampleFade" class="carousel slide carousel-fade">
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                        <img src="./public/Imag1.webp" class="d-block w-100" alt="..." height={"500px"} width={"250px"}/>
                        </div>
                        <div class="carousel-item">
                        <img src="./public/imag2.webp" class="d-block w-100" alt="..." height={"500px"} width={"250px"}/>
                        </div>
                        <div class="carousel-item">
                        <img src="./public/imag3.webp" class="d-block w-100" alt="..." height={"500px"} width={"250px"}/>
                        </div>
                        <div class="carousel-item">
                        <img src="./public/imag4.webp" class="d-block w-100" alt="..." height={"500px"} width={"250px"}/>
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
                <h5>Feliz Navidad a tod@s !!!</h5>
                <p>arbolito
                    silencioso arbolito de Navidad
                    eres tan pequeño
                    que pareces más una flor
                    ¿quién te encontró en el verde bosque?
                    ¿y sentiste mucho tener que marcharte?
                    mira                  yo te consolaré
                    porque tienes un olor tan dulce
                    besaré tu fría corteza
                    y te protegeré con un abrazo muy fuerte
                    igual que haría tu madre,
                    así que no tengas miedo</p>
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
export default Segunda;