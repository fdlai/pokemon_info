import { useParams, Link } from "react-router-dom";
import "../blocks/PokemonInfo.css";
import { useState, useEffect } from "react";
import Loading from "./Loading";

interface apiData {
  name: string;
  sprites: { other: { "official-artwork": { front_default: string } } };
  abilities: { ability: { name: string; url: string } }[];
  height: number;
  stats: { base_stat: number; stat: { name: string } }[];
}

interface PokemonInfoState {
  name: string;
  image: string;
  abilities: { ability: { name: string; url: string } }[];
  height: number;
  hp: number;
  attack: number;
  defense: number;
  "special-attack": number;
  "special-defense": number;
  speed: number;
}

// Define a union type for stat keys that have number values
type StatKey =
  | "hp"
  | "attack"
  | "defense"
  | "special-attack"
  | "special-defense"
  | "speed";

export default function PokemonInfo() {
  const { pokemonName } = useParams();
  const [pokemonInfo, setPokemonInfo] = useState<PokemonInfoState>({
    name: "",
    image: "",
    abilities: [{ ability: { name: "", url: "" } }],
    height: 0,
    hp: 0,
    attack: 0,
    defense: 0,
    "special-attack": 0,
    "special-defense": 0,
    speed: 0,
  });

  const [pokemonExists, setPokemonExists] = useState(true);
  const [isPokemonInfoLoading, setIsPokemonInfoLoading] = useState(true);
  const [imageHasLoaded, setImageHasLoaded] = useState(false);

  const capitalizedPokemonName =
    pokemonInfo.name[0]?.toUpperCase() + pokemonInfo.name.slice(1);

  function filterPokemonInfo(info: apiData): PokemonInfoState {
    const result: PokemonInfoState = {
      name: info.name,
      image: info.sprites.other["official-artwork"]["front_default"],
      abilities: info.abilities,
      height: info.height,
      hp: 0,
      attack: 0,
      defense: 0,
      "special-attack": 0,
      "special-defense": 0,
      speed: 0,
    };

    info.stats.forEach((obj) => {
      // Explicitly check if stat name is one of the valid keys
      if (
        (
          [
            "hp",
            "attack",
            "defense",
            "special-attack",
            "special-defense",
            "speed",
          ] as const
        ).includes(obj.stat.name as StatKey)
      ) {
        result[obj.stat.name as StatKey] = obj.base_stat;
      }
    });

    return result;
  }

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}/`)
      .then((res) => {
        if (res.ok) {
          return res.json();
        }
        return Promise.reject(res.status);
      })
      .then((data) => {
        console.log(data);
        setPokemonInfo(filterPokemonInfo(data));
        setPokemonExists(true);
      })
      .catch((err) => {
        console.error(err);
        setPokemonExists(false);
      })
      .finally(() => {
        setIsPokemonInfoLoading(false);
      });
  }, [pokemonName]);

  return (
    <div className="pokemon-info">
      {!isPokemonInfoLoading && (
        <div className="pokemon-info__content">
          {pokemonExists && (
            <>
              <img
                src={pokemonInfo.image}
                alt={pokemonInfo.name}
                className="pokemon-info__image"
                onLoad={() => setImageHasLoaded(true)}
                onError={() => setImageHasLoaded(false)}
              />

              <div
                style={{
                  visibility: `${imageHasLoaded ? "visible" : "hidden"}`,
                }}
              >
                <h2 className="pokemon-info__name">{capitalizedPokemonName}</h2>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Height:</h3>
                  <p>{pokemonInfo.height}</p>
                </div>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Hp:</h3>
                  <p>{pokemonInfo.hp}</p>
                </div>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Attack:</h3>
                  <p>{pokemonInfo.attack}</p>
                </div>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Defense:</h3>
                  <p>{pokemonInfo.defense}</p>
                </div>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Special-attack:</h3>
                  <p>{pokemonInfo["special-attack"]}</p>
                </div>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Special-defense:</h3>
                  <p>{pokemonInfo["special-defense"]}</p>
                </div>
                <div className="pokemon-info__stat-container">
                  <h3 className="pokemon-info__stat-title">Speed:</h3>
                  <p>{pokemonInfo.speed}</p>
                </div>
                <h3>Abilities:</h3>
                <ul>
                  {pokemonInfo.abilities.map((obj) => (
                    <li key={obj.ability.url}>
                      <Link
                        to={`/info?ability=${obj.ability.name}`}
                        className="pokemon-info__link"
                      >
                        {obj.ability.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {!pokemonExists && <h2>{pokemonName} is not a pokemon</h2>}
        </div>
      )}
      {isPokemonInfoLoading && <Loading />}
    </div>
  );
}
