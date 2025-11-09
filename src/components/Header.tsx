import "../blocks/Header.css";
import { Link } from "react-router-dom";
import pokeball from "../assets/poke-ball.svg";

export default function Header() {
  return (
    <header className="header">
      <Link to={"/"}>
        <img className="header__logo" src={pokeball} alt="pokeball image" />
      </Link>
    </header>
  );
}
