const ddlUnits = document.querySelector("#ddlUnits");
const ddlDay = document.querySelector("#ddlDay");
const textSearch = document.querySelector("#textSearch");
const btnSearch = document.querySelector("#btnSearch");
const dvCityCountry = document.querySelector("#dvCityCountry");
const dvCurrentDate = document.querySelector("#dvCurrentDate");
const dvCurrentTemp = document.querySelector("#dvCurrentTemp");
const pFeelsLike = document.querySelector("#pFeelsLike");
const pHumidity = document.querySelector("#pHumidity");
const pWind = document.querySelector("#pWind");
const pPrecipitation = document.querySelector("#pPrecipitation");


let cityName, countryName, weatherData;

async function getGeoData() {
    let search = textSearch.value.trim();

    if (search === "") {
        return;
    }

    const url = `https://nominatim.openstreetmap.org/search?q=${search}&format=jsonv2&addressdetails=1`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result) || result.length === 0 || !result[0]) {
            dvCityCountry.textContent = "No results";
            dvCurrentDate.textContent = "";
            return;
        }

        let lat = result[0].lat;
        let lon = result[0].lon;

        getWeatherData(lat, lon);
        loadLocationData(result);
    } catch (error) {
        console.error(error.message);
    }
}

function loadLocationData(locationData) {
    let location = locationData[0].address;
    cityName = location.city;
    countryName = location.country;
    
    let dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric",
    }
    
    let date = new Intl.DateTimeFormat("en-US", dateOptions).format(new Date());

    dvCityCountry.textContent = `${cityName}, ${countryName}`;
    dvCurrentDate.textContent = date;
}

async function getWeatherData(lat, lon) {
    let tempUnit = "celsius";
    let windUnit = "kmh";
    let preciUnit = "mm";

    // If toggle value = F
    if (ddlUnits.value === "F") {
        tempUnit = "fahrenheit";
        windUnit = "mph";
        preciUnit = "inch";
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=precipitation,weather_code,temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m&wind_speed_unit=${windUnit}&temperature_unit=${tempUnit}&precipitation_unit=${preciUnit}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        weatherData = await response.json();
        console.log(weatherData);

        loadCurrentWeather(weatherData);
        loadDailyForecast(weatherData);
        loadHourlyForecast(weatherData);
    } catch (error) {
        console.error(error.message);
    }
}

function loadCurrentWeather() {
    dvCurrentTemp.textContent = Math.round(weatherData.current.temperature_2m);
    pFeelsLike.textContent = Math.round(weatherData.current.apparent_temperature);
    pHumidity.textContent = weatherData.current.relative_humidity_2m;
    pWind.textContent = `${weatherData.current.wind_speed_10m} ${weatherData.current_units.wind_speed_10m.replace("mp/h", "mph")}`;
    pPrecipitation.textContent = `${weatherData.current.precipitation} ${weatherData.current_units.precipitation.replace("inch", "in")}`;
}

function loadDailyForecast() {
    let daily = weatherData.daily;

    for (let i = 0; i < 7; i++) {
        const options = {weekday: "short"};
        let date = new Date(daily.time[i]);
        let dayOfWeek = new Intl.DateTimeFormat("en-US", options).format(date);        
        let dvForecastDay = document.querySelector(`#dvForecastDay${i + 1}`);
        let weatherCodeName = getWeatherCodeName(daily.weather_code[i]);
        let dailyHigh = Math.round(daily.temperature_2m_max[i]) + "°";
        let dailyLow = Math.round(daily.temperature_2m_min[i]) + "°";

        while (dvForecastDay.firstChild) {
            dvForecastDay.removeChild(dvForecastDay.firstChild)
        }

        addDialyElement("p", "daily__day-title", dayOfWeek, "", dvForecastDay, "afterbegin");
        addDialyElement("img", "daily__day-icon", "", weatherCodeName, dvForecastDay, "beforeend");
        addDialyElement("div", "daily__day-temps", "", "", dvForecastDay, "beforeend");

        let dvDailyTemps = document.querySelector(`#dvForecastDay${i + 1} .daily__day-temps`);
        addDialyElement("p", "daily__day-high", dailyHigh, "", dvDailyTemps, "afterbegin");
        addDialyElement("p", "daily__day-low", dailyLow, "", dvDailyTemps, "beforeend");
    }
}

function addDialyElement(tag, className, content, weatherCodeName, parentElement, position) {
    const newElement = document.createElement(tag);
    newElement.setAttribute("class", className);

    if (content !== "") {
        const newContent = document.createTextNode(content);
        newElement.appendChild(newContent);
    }

    if (tag === "img") {
        newElement.setAttribute("src", `./assets/images/icon-${weatherCodeName}.webp`);
        newElement.setAttribute("alt", weatherCodeName);
        newElement.setAttribute("width", "320");
        newElement.setAttribute("height", "320");
    }

    parentElement.insertAdjacentElement(position, newElement);
}

function loadHourlyForecast() {
    let dayIndex = parseInt(ddlDay.value, 10);

    let firstHour = 24 * dayIndex;
    let lastHour = 24 * (dayIndex + 1) - 1;
    let weatherCodes = weatherData.hourly.weather_code;
    let temperatures = weatherData.hourly.temperature_2m;
    let hours = weatherData.hourly.time;
    let id = 1;

    for (let h = firstHour; h <= lastHour; h++) {
        let weatherCodeName = getWeatherCodeName(weatherCodes[h]);
        let temperature = Math.round(temperatures[h]) + "°";
        let hour = new Date(hours[h]).toLocaleString("en-US", { hour: 'numeric', hour12: true });
        let dvForecastHour = document.querySelector(`#dvForecastHours${id}`)

        while (dvForecastHour.firstChild) {
            dvForecastHour.removeChild(dvForecastHour.firstChild)
        }

        addDialyElement("img", "hourly__hour-icon", "", weatherCodeName, dvForecastHour, "afterbegin");
        addDialyElement("p", "hourly__hour-time", hour, "", dvForecastHour, "beforeend");
        addDialyElement("p", "hourly__hour-temp", temperature, "", dvForecastHour, "beforeend");

        id++;
    }
}

function getWeatherCodeName(code) {
    const weatherCodes = {
        0: "sunny",
        1: "partly-cloudy",
        2: "partly-cloudy",
        3: "overcast",
        45: "fog",
        48: "fog",
        51: "drizzle",
        53: "drizzle",
        55: "drizzle",
        56: "drizzle",
        57: "drizzle",
        61: "rain",
        63: "rain",
        65: "rain",
        66: "rain",
        67: "rain",
        71: "snow",
        73: "snow",
        75: "snow",
        77: "snow",
        80: "rain",
        81: "rain",
        82: "rain",
        85: "snow",
        86: "snow",
        95: "storm",
        96: "storm",
        99: "storm",
    }

    return weatherCodes[code];
}

function populateDayOfWeek() {
    let currentDate = new Date();
    let currentDay;
    
    
    for (let i = 0; i < 7; i++) {
        currentDay = new Intl.DateTimeFormat("en-US", { weekday: 'long' }).format(currentDate);
        const newOption = document.createElement("option");
        const dayOfWeek = document.createTextNode(currentDay);

        newOption.setAttribute("class", "hourly__select-day");
        newOption.setAttribute("value", i);
        newOption.appendChild(dayOfWeek);

        ddlDay.insertAdjacentElement("beforeend", newOption);

        currentDate.setDate(currentDate.getDate() + 1);
    }

    ddlDay.value = "0";
}

populateDayOfWeek();

btnSearch.addEventListener("click", getGeoData);
ddlUnits.addEventListener("change", getGeoData)
ddlDay.addEventListener("change", loadHourlyForecast);