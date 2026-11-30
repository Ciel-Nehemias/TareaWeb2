import "./estilo.css";
import Footer from "./Footer";
import Menu from "./Menu";
import Redes from "./Redes";
function Principal()
{
    return(
        <div className="padre">
            <div className="c1">
                <h1>PAGINA 1</h1>
            </div>
            <div className="c2">
                <Menu/>
            </div>
            <div className="c3">
                <div className="card" style={{ width: "18rem" }}>
                    <img src="./public/imag8.webp" className="card-img-top" alt="..." width={"250px"} height={"250px"} />
                    <div className="card-body">
                        <h5 className="card-title">Mi Cartilla</h5>
                        <p className="card-text">
                        Feliz Navidad!!!
                        </p>
                        <a href="https://search.brave.com/go/v1#AZQC5ZhSCPhOaw2YlAFLsfdSvk3wtpWeWSlOBeRUgCuxBZoEEDUDuGAEyAoGXAbprGiZdH93nOjkXALaY0hZtntulo71nfYUsp9RCUlr1TMODd4SeRQhrXrgV3iFr90tjeuI7z6G1cnvp1df-LKG-yVBy5L85AmXjWTXXujiiEJnLE4WlysIxWzI_2k0SDj6u8hNSkcUItpVoBI8cD4h7wU" className="btn btn-primary">Abre la Cartilla</a>
                    </div>
                </div>
                <br/>
                <div className="card" style={{ width: "18rem" }}>
                    <img src="./public/imag9.webp" className="card-img-top" alt="..." width={"250px"} height={"250px"}/>
                    <div className="card-body">
                        <h5 className="card-title">Mi Cartilla</h5>
                        <p className="card-text">
                        Feliz Año Nuevo
                        </p>
                        <a href="https://search.brave.com/go/v1#AUSf1IocqMpFaw2ZDAEYZiyBfs46KxgW7LXUeJljgGcbsXIFVVN2V63CDF3KGERRY10hnmK4DlfpAoGX2uQd93rRIAxocrwRocMgcdjOt9M31oXrw0q6EBEIZDr7ZKWqHwDFaV62P9e__zkf6bDTVH8P6FHJwAh77FTfGZSKHIjDDirDDrdiBVHXBl4klJljVc_fiSbOaQCxvKXn5tFO1cWd2YLF38nlgQ3MFre71sdURKAGAA" className="btn btn-primary">Abre la Cartilla</a>
                    </div>
                </div>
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
export default Principal;