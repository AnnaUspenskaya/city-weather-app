import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { useState, useEffect } from 'react';
import { getWeather, getForecast, getForecastByZip, getWeatherByZip} from './services/weatherService';
import { handleIcon } from './utils/handleIcon';


const App = () => {

  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [error, setError] = useState(null);

  const [city, setCity] = useState("New York");
  const [searchCity, setSearchCity] = useState("");
  const [tUnit, setTemp] =useState("F");
  const five_day_forecast = forecastData?.list?.filter(item =>
  item.dt_txt.includes("12:00:00"));
  const tempF = forecastData?.list?.[0]?.main?.temp;;
  const convertToC = (tempF) => (tempF - 32) * 5 / 9;

  const convertTemp = (t) => {
    return tUnit === "C" ? Math.round((t-32)*5/9) : Math.round(t)
  };
  
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const day_name = date.toLocaleDateString("en-US", { weekday: "short" });
    const day_number = date.getDate();
    return `${day_name} ${day_number}`
  }

  const [darkMode, setDarkMode] = useState(false);
  const toggleMode = () => {
    setDarkMode(!darkMode);
  };
  function handleSubmit(e) {
    e.preventDefault();
    setCity(searchCity);
  }
  // F to C toggle function 
  function handleTempToggle(){
    setTemp(t => (t === "C" ? "F" : "C"));
  }
  // capitalize the first letter of weather description
const capitalize = (str = "") =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

useEffect(() => {
  const fetchData = async () => {
      let zip_code = /^\d{5}$/.test(searchCity);

    try {
      setError(null);

      let weather = await getWeather(city);
      let forecast = await getForecast(city);

    if(zip_code){
      forecast=await getForecastByZip(city);
      weather = await getWeatherByZip(city);
    }else{
      weather = await getWeather(city);
      forecast= await getForecast(city);
    }

      setWeatherData(weather);
      setForecastData(forecast);

    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    }
  };

  fetchData();
}, [city]);

  return (
    <div className={`container ${darkMode ? "app dark-mode" : "app light-mode"}`}>
      

 {/* TOGGLE MODE BUTTON  */}
 <div className="row title">
  <div className="col">
 <h1>CityWeather</h1>
 </div>
 <div className="col-auto ms-auto">
  <div 
    className={`toggle-switch ${darkMode ? "active" : ""}`} 
    onClick={toggleMode}>
    <span className="toggle-icon sun">🌞</span>
    <span className="toggle-icon moon">🌙</span>
    <div className="toggle-circle"></div>
  </div>
  </div>
 </div>


{/* SEARCH FORM FOR CITY  */}

<form onSubmit={handleSubmit} className="mb-3">

  <div className="input-group">
    <input
      type="text"
      id="searchCity"
      name="searchCity"
      className="form-control"
      placeholder="Search City or Zip Code"
      value={searchCity}
      onChange={(e) => setSearchCity(e.target.value)}
    />
    <button type="submit" className="btn btn-primary">
      Search
    </button>
  </div>
</form>

{error && (
  <div className="alert alert-danger text-center">
    {error}
  </div>
)}

{/* CURRENT WEATHER */}

<div className="row">

  <div className="col text-center">


<h1>{city.toUpperCase()}</h1>

{weatherData && (
  <>
  <p> Current weather</p>
    <img
      src={handleIcon(weatherData.weather?.[0]?.description)}
      alt="weather-icon"
    />
      <p>{capitalize(weatherData.weather?.[0]?.description)}</p>
    <h1>{convertTemp(weatherData.main.temp)}°{tUnit}</h1>
  </>
)}

</div>
{/* TOGGLE BUTTON F to C */}
<div className="col-auto ms-auto">
      <button 
        type="button" 
        className="btn btn-light"
        onClick={handleTempToggle}>&deg;{tUnit==="C" ? "F":"C"}
      </button>
      </div>
</div>
<br></br>
{/* FIVE DAYS WEATHER */}
  <div className = "row text-center">
{five_day_forecast?.map((day, index) => (

    <div className="col forecast" key={index}>
      <p>{formatDate(day.dt_txt)}</p>
            <img
        src={handleIcon(day.weather[0]?.description)}
        alt="forecast-icon"
        className="forecast-icon"
      />
      <p>{capitalize(day.weather?.[0]?.description)}</p>
      <p>{convertTemp(day.main.temp)}°{tUnit}</p>
    </div>
 
))}
 </div>


    </div>
  )
}

export default App