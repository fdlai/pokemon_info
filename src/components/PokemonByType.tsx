import { useEffect, useState } from "react";
import "../blocks/PokemonByType.css";
import { useParams, Navigate, Link } from "react-router-dom";

interface pokemon {
  name: string;
  url: string;
}

interface singlePokemon {
  pokemon: pokemon;
}

export default function PokemonByType() {
  const [pokemon, setPokemon] = useState([]);
  const { type } = useParams();

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/type/${type}`)
      .then((res) => {
        if (res.ok) {
          return res.json();
        }
        return Promise.reject(res.status);
      })
      .then((data) => {
        setPokemon(data.pokemon);
      })
      .catch((err) => {
        console.error(err);
        alert("Could not find type of pokemon");
      });
  }, [type]);

  if (!type) {
    return <Navigate to={"/"} />;
  }

  return (
    <section className="pokemon-by-type">
      <h2 className="pokemon-by-type__title">
        {type[0]?.toUpperCase() + type?.slice(1)} Pokemon
      </h2>
      <ul className="pokemon-by-type__list">
        {pokemon.map((singlePokemon: singlePokemon) => {
          const pokemonName = singlePokemon.pokemon.name;
          return (
            <li className="pokemon-card" key={singlePokemon.pokemon.url}>
              <Link
                className="pokemon-card__link"
                to={`/pokemon/${pokemonName}`}
              >
                <h3 className="pokemon-card__name">
                  {pokemonName[0].toUpperCase() + pokemonName.slice(1)}
                </h3>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
