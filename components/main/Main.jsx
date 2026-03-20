import Formulario from "../formulario/FormularioInput"
import Numeros from "../container-numeros/Numeros";
import Histograma from "../grafico/Histogramad3";

import { useState } from "react";


function Main(){

    const [numerosGenerados, setNumerosGenerados] = useState([])
    const [datosHistograma, setDatosHistograma] = useState([])
    // d-md-grid align-items-center justify-content-center

    return(
        <div className="container-fluid py-2 px-4 ">
            <div className="row g-3">
                
                <div className="col-12 col-md-5" >
                    <Formulario  setNumerosGenerados={setNumerosGenerados} setDatosHistograma={setDatosHistograma}/>
                </div>
                
                <div className="col-12 col-md-7">
                    <Numeros numeros={numerosGenerados} />
                </div>
            </div  >

            <div className="row g-3 mt-2">
                <div className="col-12">
                    <Histograma data={datosHistograma}/>    
                </div>
            </div>

        </div>
    )
}

export default Main;