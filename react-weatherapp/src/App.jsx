import { useState, useRef, useEffect } from 'react';
import CityForecast from './components/CityForecast';
import CityList from './components/CityList';
import './App.css';

function App(){
   const [selectedCity, setSelectedCity] = useState("");
   return (
  <>
  <h1>Weather Forecast</h1>
  <CityList onSelectCity={setSelectedCity} />
  <CityForecast city={selectedCity} />
  </>
   )
}

export default App;
