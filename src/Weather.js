import { useState, useRef } from "react";
import axios from "axios";

function Weather() {
    const rCity = useRef();
    const [city, setCity] = useState("");
    const [info, setInfo] = useState({});

    const hCity = (event) => {
        setCity(event.target.value);
    };

    const gw = (event) => {
        event.preventDefault();
        if (city.trim() === "") {
            alert("Please Enter City Name");
            setInfo({});
            setCity("");
            rCity.current.focus();
            return;
        }
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_WEATHER_KEY}&units=metric`;
        axios.get(url)
        .then(res => {
            setInfo(res.data);
        })
        .catch(err => {
            alert("City Not Found");
            setCity("");
            setInfo({});
            rCity.current.focus();
        });
    };

    const reset = () => {
    	setCity("");
    	setInfo({});
    	rCity.current.focus();
    };

    return (
        <div className="weather-card">
            <h1>Live Weather App</h1>
            <form onSubmit={gw}>
                <input
                    type="text"
                    value={city}
                    placeholder="Enter City Name"
                    onChange={hCity}
                    ref={rCity}
                />
                <div className="btn-group">
    			<input type="submit" value="Get Weather" className="btn" />
    			<input type="button" value="Reset" className="btn reset-btn" onClick={reset} />
		</div>
            </form>

            {info.name && (
                <div className="weather-result">
                    <h2>City: {info.name}</h2>
                    <h2>Country: {info.sys?.country}</h2>
                    <h2>Temperature: {info.main?.temp} °C</h2>
                    <h2>Humidity: {info.main?.humidity}%</h2>
		    <h2>Main: {info.weather?.[0]?.main}</h2>
                    <div className="weather-info">
                        <h2>Weather: {info.weather?.[0]?.description}</h2>
                        <img
                            src={`https://openweathermap.org/img/wn/${info.weather?.[0]?.icon}@2x.png`}
                            alt="Weather Icon"
                        />
                    </div>
                    <h2>Wind: {info.wind?.speed} m/s</h2>
                </div>
            )}
        </div>
    );
}
export default Weather;