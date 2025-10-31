import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import PlanetDetails from "./components/PlanetDetails"
import planets from "./data/planets"
import './App.css'


function App() {
  return (
    <Router>
      <Header planets={planets} />
      <Routes>
        <Route path="/" element={<PlanetDetails planet={planets[0]} />} />
        {planets.map((planet) => (
          <Route
            key={planet.name}
            path={`/${planet.name.toLowerCase()}`}
            element={<PlanetDetails planet={planet} />}
          />
        ))}
      </Routes>
    </Router>
  )
}

export default App
