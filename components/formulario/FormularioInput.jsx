import { useState, useEffect } from "react";
import {generarNumerosAPI, generarHistogramaAPI} from "../../services/serviceGenerarDistribucion"

function Formulario({setNumerosGenerados, setDatosHistograma}){
    
    const [distribucion, setDistribucion] = useState("")
    const [generarHistograma, setGenerarHistograma] = useState(false)
    const [errorParametros, setErrorParametros] = useState("")
    
    
    
    const CONFIG_DISTRIBUCIONES = {

        Uniforme: {
            parametros: [
            { name: "A", label: "A (límite inferior)" },
            { name: "B", label: "B (límite superior)" }
            ],
            validacion: (p) => {
            if (Number(p.A) >= Number(p.B)) {
                return "A debe ser menor que B"
            }
            return ""
            }
        },

        Normal: {
            parametros: [
            { name: "Media", label: "Media (μ)" },
            { name: "Desviacion", label: "Desviación estándar (σ)" }
            ],
            validacion: (p) => {
            if (Number(p.Desviacion) <= 0) {
                return "La desviación estándar debe ser mayor que 0"
            }
            return ""
            }
        },

        ExponencialNegativa: {
            parametros: [
            { name: "Lambda", label: "Lambda (λ)" }
            ],
            validacion: (p) => {
            if (Number(p.Lambda) <= 0) {
                return "Lambda debe ser mayor que 0"
            }
            return ""
            }
        }

    }

    const validarFormularioParametros = (datos) => {

        const config = CONFIG_DISTRIBUCIONES[distribucion]

        if (!config) return ""

        return config.validacion(datos)

    }


    const handleChange = (event) => {
        const valor = event.target.value;
        setDistribucion(valor)
        
    };

    const handleChangeHistogram = (event) => {
        const valor = (event.target.value === "true")
        setGenerarHistograma(valor)
        
    };

    //Manejo del ENVIO DEL FORMULAIO
    const handleSubmit = async (event) =>{
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const datos = Object.fromEntries(formData.entries());
        const {cantidadNumeros, ...parametros } = datos
        console.log(parametros)
        
        const error = validarFormularioParametros(datos)
        setErrorParametros(error)
        
        const parametrosNumericos = Object.fromEntries(
        Object.entries(parametros).map(([key, value]) => [key, Number(value)])
        );
        
        const datosParaEnviar = {
            "cantidadNumeros":Number(cantidadNumeros),
            "distribucion":distribucion,
            "parametros":parametrosNumericos,
            "cantidadIntervalos":10
        }

        try {
        const respuestaNumeros = await generarNumerosAPI(datosParaEnviar);
        setNumerosGenerados(respuestaNumeros.numerosGenerados);
        
        if (generarHistograma){
            
            const datosParaEnviarHistograma = {
            "numeros":respuestaNumeros.numerosGenerados,
            "intervalos":parametrosNumericos['cantidadIntervalos']
            }
            
            const respuestaHistograma = await generarHistogramaAPI(datosParaEnviarHistograma);
            setDatosHistograma(respuestaHistograma.datosHistograma) 
        }
        else{
            setDatosHistograma([])
        }

        } catch (error) {
            console.error("Error:", error);
        }

        
    }
    

    return(
        <div className="card shadow p-4">
            
            <div className="mb-3">
                <select className="form-select" value={distribucion} onChange={handleChange}>
                    <option value="" defaultValue disabled>Seleccione una distribución</option>
                    <option value="Uniforme">Distribución probabilistica Uniforme</option>
                    <option value="ExponencialNegativa">Distribución probabilistica Exp. Negativa</option>
                    <option value="Normal">Distribución probabilistica Normal</option>
                    <option value="" disabled>Poisson - Proximamente...</option>
                </select>
            </div>

            <form onSubmit={handleSubmit} id="generadorDistribucion">

                {CONFIG_DISTRIBUCIONES[distribucion]?.parametros.map(param => (

                        <div className="mb-3" key={param.name}>

                            <label className="form-label">
                            {param.label}
                            </label>

                            <input
                            type="number"
                            step="0.0001"
                            className="form-control"
                            name={param.name}
                            />

                        </div>

                        ))}

                        {errorParametros && (
                            <div className="alert alert-danger">
                                {errorParametros}
                            </div>
                            )}

                    {distribucion && (
                        <>  
                            <div className="mb-3">
                                <label className="form-label" htmlFor="cantNumeros">Cantidad de números</label>
                                <input
                                id="cantidadNumeros"
                                className="form-control"
                                min="1"
                                type="number"
                                name="cantidadNumeros"
                               
                                placeholder="enter cantidad de números"
                                required
                                />
                            </div>
                            
                            <div className="mb-3">
                                <label className="form-label" htmlFor="histograma">Generar Histograma</label>
                                <select className="form-select" value={generarHistograma} onChange={handleChangeHistogram}>
                                    <option value="true" defaultValue >Si</option>
                                    <option value="false">No</option>
                                </select>
                            </div>

                            {generarHistograma && (
                                <>
                                    <div className="mb-3">
                                        <label className="form-label" htmlFor="cantidadIntervalos">Cantidad de Intervalos</label>
                                        <input
                                        id="cantidadIntervalos"
                                        className="form-control"
                                        type="number"
                                        min="1"
                                        name="cantidadIntervalos"
                                    
                                        placeholder="enter cantidad de intervalos"
                                        required
                                        />
                                    </div>
                                </>
                            )}

                            <div className="mb-3">
                                <button className="btn btn-primary w-100" type="submit">Generar</button>
                            </div>
                        </>
                        )}

            </form>
        </div>
    )

}

export default Formulario;