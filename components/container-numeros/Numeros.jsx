import { Virtuoso } from "react-virtuoso";

function Numeros({ numeros }) {
    
    if (!numeros || numeros.length === 0) {
    
        return <div className="alert alert-info text-center mt-4">
            No hay números generados
        </div>;
    }

  
    return (
    
    <div className="card shadow">
            <div className="card-header">
                    Orden - Número generado
            </div>
            
            <div className="list-group list-group-flush">
            <Virtuoso
            defaultItemHeight={20}
            style={{ height: 458 }}
            totalCount={numeros.length}
            itemContent={(index) => (
                <div className="list-group-item">
                {index + 1} - {numeros[index]}
                </div>
            
            )}
            />
            </div>
    </div>
  );
}

export default Numeros
