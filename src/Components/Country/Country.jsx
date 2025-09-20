import React from "react";

const Country = ({ country }) => {
//   console.log(country.population.population);
  return (
    <div>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name Of County: {country.name.common} Offical Name : {country.name.official}</h3>
      <h3>Population: {country.population.population}</h3>
    </div>
  );
};

export default Country;
