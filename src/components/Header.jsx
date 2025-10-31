import { Link } from "react-router-dom"
import "./Header.css"

export default function Header({ planets }) {
  return (
    <header className="header">
      <h1 className="logo">THE PLANETS</h1>
      <nav className="nav">
        {planets.map((planet) => (
          <Link
            key={planet.name}
            to={`/${planet.name.toLowerCase()}`}
            className="nav-link"
          >
            {planet.name}
          </Link>
        ))}
      </nav>
    </header>
  )
}
