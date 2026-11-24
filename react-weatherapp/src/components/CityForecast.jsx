const CityForecast = (props) => {
    //If no city selected on start , then return the message "select a city"
    if(!props.city) {
        return <p>Select a city</p>;
    }
    const forecast = weatherData[props.city];
    return (
    <>
    <h1>{props.city}</h1>
    <p>{forecast.summary}</p>
    <p>{forecast.details}</p>
    </>
    ) 
}

//hard-coded cities

export const weatherData = {
 NewYork: {
 summary: "Sunny, 25°C",
 details: "Clear skies throughout the day with mild temperatures.",
 },
 London: {
 summary: "Cloudy, 18°C",
 details: "Overcast with occasional light rain in the afternoon.",
 },
 Tokyo: {
 summary: "Rainy, 22°C",
 details: "Continuous rain expected throughout the day.",
 },
};


export default CityForecast