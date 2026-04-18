import React from "react";


function Pokemon({ pokemons }) {
    return (
        <div className="pokemon">
            {
                pokemons.map((el, idx) => (
                    <div className="pokemon--card">
                        <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idx}.png`} alt="img" />
                        <h1>{el.name}</h1>
                    </div>
                ))
            }
        </div>
    )
}



export default Pokemon;