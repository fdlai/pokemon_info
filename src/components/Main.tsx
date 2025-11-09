import "../blocks/Main.css";
import InfoDisplay from "./InfoDisplay";
import PokemonByType from "./PokemonByType";
import PokemonInfo from "./PokemonInfo";
import Types from "./Types";
import { Route, Routes } from "react-router-dom";

export default function Main() {
  return (
    <main className="main">
      <Routes>
        <Route path={"/"} element={<Types />} />
        <Route path={"/type/:type"} element={<PokemonByType />} />
        <Route path={"/pokemon/:pokemonName"} element={<PokemonInfo />} />
        <Route path={"/info"} element={<InfoDisplay />} />
        <Route path={"*"} element={<div>404 not found</div>} />
      </Routes>
    </main>
  );
}
