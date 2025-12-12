export const Card = ({pokemon}) => {
    
    
    return (
        <div className="col-sm-6 col-md-3 justify-content-center d-flex inline-block p-3">
            <div className= "card bg-success p-2 text-dark bg-opacity-50" >
                <div className="d-flex justify-content-center" style={{width: "100%", overflow:"hidden", }}>
                    <img src={pokemon.imagen} className="card-img-top" alt="..." />
                </div>
                <div className="card-body">
                    <h5 className="card-tittle">{pokemon.nombre}</h5>
                    <p className="card-text">{pokemon.clan}</p>
                    <p className="card-text">{pokemon.elemento}</p>
                    <ul>
                        {pokemon.Habilidades.map(habilidad =>{
                            return(
                                <li key={habilidad}>{habilidad}</li>

                            )
                        })}
                    </ul>
                    </div>
            </div>

        </div>
    )
}