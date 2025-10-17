import React, { useState } from "react";
import Scene from "./Scene";
import yellowCircle from "/public/textures/yellow.png";
import purpleCircle from "/public/textures/purple.png";
import blackBorderCircle from "/public/textures/black_border.png";
import purple_planet_border from "/public/textures/purple.png";
import { planetsData } from "../utils/PlanetData";

function PlanetInfo() {
  const [activePlanet, setActivePlanet] = useState(planetsData[0]);
  const [change, setChange] = useState(activePlanet.colorKey);

  const handlePlanetClick = (planet) => {
    setActivePlanet(planet);
    setChange(planet.colorKey);
  };
  const currentIndex = planetsData.findIndex(
    (p) => p.id === activePlanet.id
  );

  const leftPlanet =
    planetsData[(currentIndex - 1 + planetsData.length) % planetsData.length];
  const rightPlanet =
    planetsData[(currentIndex + 1) % planetsData.length];

  return (
    <section className="planet-section">
      <div className="planet-details">
        <h2 className="planet-title">{activePlanet.name}</h2>
        <div className="planet-stats">
          <div><span>GALAXY</span> {activePlanet.galaxy}</div>
          <div><span>DIAMETER</span> {activePlanet.diameter}</div>
          <div><span>DAY LENGTH</span> {activePlanet.dayLength}</div>
          <div><span>AVG TEMPERATURE</span> {activePlanet.temperature}</div>
          <div><span>CLIMATE</span> {activePlanet.climate}</div>
        </div>
        <Scene isPurple={change === "purple_planet"} isYellow={change === "yellow"} purple_planet={change === "purple_planet"}  blue={change === "blue"}/>
      </div>

      <div className="planet-visuals">
        <div className="orbit orbit-1"></div>
        <div className="orbit orbit-2">
          <div className="orbit-icon">
            <img src={purpleCircle} alt="Etheron Planet" className="planet-img" />
          </div>
        </div>
        <div className="orbit orbit-3">
          <div className="orbit-icon">
            <img src={blackBorderCircle} alt="Etheron Planet" className="planet-img size-lg" />
          </div>
        </div>
        <div className="orbit orbit-4">
          <div className="orbit-icon">
            <img src={yellowCircle} alt="Etheron Planet" className="planet-img" />
          </div>
        </div>
        <div className="orbit orbit-5">
          <div className="orbit-icon">
            <img src={purple_planet_border} alt="Etheron Planet" className="planet-img size-lg" />
          </div>
        </div>

        <div className="planet-left" onClick={() => handlePlanetClick(leftPlanet)}>
          <img src={leftPlanet.icon} alt={leftPlanet.name} />
          <span>{leftPlanet.name}</span>
        </div>

        <div className="planet-right" onClick={() => handlePlanetClick(rightPlanet)}>
          <span>{rightPlanet.name}</span>
          <img src={rightPlanet.icon} alt={rightPlanet.name} />
        </div>
      </div>
    </section>
  );
}

export default PlanetInfo;
