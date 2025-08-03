import React, {useEffect, useState} from 'react';
import Navbar from '../components/Navbar';
import PokemonCard from '../components/PokemonCard';
import { Container } from '@mui/system';
import Grid from '@mui/material/Grid';
import axios from 'axios';

export const Home = () => {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    getPokemons();
  }, []);

  const getPokemons = () => {
    let endpoints = [];
    for (let i = 1; i <= 50; i++) {
      endpoints.push(`https://pokeapi.co/api/v2/pokemon/${i}`);
    }
    axios.all(endpoints.map((endpoint) => axios.get(endpoint))).then((res) => setPokemons(res));
  };
  
  const pokemonFilter = (name) => {
    let filteredPokemons = [];
    if (name === '') {
      getPokemons();
    }
    for (let i in pokemons) {
      if(pokemons[i].data.name.includes(name)) {
        filteredPokemons.push(pokemons[i]);
      }
    }
    setPokemons(filteredPokemons);
  };

  return (
    <div>
      <Navbar pokemonFilter={pokemonFilter}/>
      <Container maxWidth={false}>
        <Grid container sx={{ width: '100%' }} spacing={3}>
            {pokemons.map((pokemon, key) => (
              <Grid size={2} key={key}>
                <PokemonCard name={pokemon.data.name} image={pokemon.data.sprites.front_default} types={pokemon.data.types}/>
              </Grid>
            ))}
        </Grid>
      </Container>
    </div>
  )
};
