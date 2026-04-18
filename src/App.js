import axios from 'axios';
import './App.css';
import { use, useEffect, useState } from 'react';
import Pokemon from './components/Pokemon/Pokemon';

function App() {
  let [pokemons, setPokemons] = useState([])

  function getPokemons() {
    axios.get(`https://pokeapi.co/api/v2/pokemon/`).then((item) => {
      setPokemons(item.data.results)
      // console.log(item.data.results);
    })
  }
  useEffect(() => {
    getPokemons()
  }, [])

  console.log(pokemons);


  return (
    <div className="App">
    
      <Pokemon pokemons={pokemons} />
    </div>
  );
}

export default App;
