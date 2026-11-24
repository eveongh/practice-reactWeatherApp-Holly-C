import {weatherData} from "./CityForecast"

//buttons
const CityList = ({onSelectCity}) => {
    const cities = Object.keys(weatherData);
    return (
    <>
       {cities.map((city) => (
        <button key={city} onClick={() => onSelectCity(city)}>
          {city}
        </button>
      ))}
    </>
    );
};

export default CityList