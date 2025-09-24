import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries }) => {
  // console.log(handleVisitedCountries);
  const [visited, setVisited] = useState(false);
  //   console.log(country.population.population);
  const handleVisited = () => {
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
// SECOND SYSTEM
    // setVisited( visited ? false : true)
    // third system
    setVisited(!visited);
    handleVisitedCountries(country);
  };
  return (
    <div className={`country ${visited ? 'country-visited' : 'country-not-visited'}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>
        Name Of County: {country.name.common} Offical Name :{" "}
        {country.name.official}
      </h3>
      <h3>Population: {country.population.population}</h3>
      <p>
        Area: {country.area.area}{" "}
        {country.area.area > 30000 ? "Big country" : "Small Country"}
      </p>
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not VIsited"}
      </button>
    </div>
  );
};

export default Country;
