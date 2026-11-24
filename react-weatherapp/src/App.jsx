import { useState, useRef, useEffect } from 'react';
import CityForecast, {weatherData} from './components/CityForecast';
import CityList from './components/CityList';
import './App.css';

function App(){
   const [selectedCity, setSelectedCity] = useState("");

 useEffect (() => {
   if (!selectedCity) return; 

      const fetchData = async () => {
         let weatherData = [];
         try {
            const response = await fetch({weatherData});
            if (!response.ok){
               throw new Error(`Unable to retrieve forecast (status ${response.status}`);
            }
            data = await response.json();
         } catch (error) {
            console.log(error);
            if (!weatherData[selectedCity]) {
               setError(error.message);
            }
      }
   };
      fetchData();
    } , [selectedCity]);

   return (
  <>
  <h1>Weather Forecast</h1>
  <CityList onSelectCity={setSelectedCity} />
  <CityForecast city={selectedCity} />
  </>
   )
}

export default App;
