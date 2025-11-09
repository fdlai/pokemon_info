import "../blocks/Types.css";
import { pokemonTypes } from "../utils/constants";
import { Link } from "react-router-dom";

export default function Types() {
  return (
    <section className="types">
      <h2 className="types__title">Pokemon types:</h2>
      <ul className="types__list">
        {pokemonTypes.map((type, index) => {
          return (
            <li className="type" key={index}>
              <Link className="type__link" to={`/type/${type}`}>
                <h2 className="type__title">{type}</h2>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
