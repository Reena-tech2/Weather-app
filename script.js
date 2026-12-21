const submitBtn = document.querySelector("#submit");
const weatherDiv = document.querySelector("#weather");
const inputCity = document.querySelector("#city");
const weatherIcon = document.querySelector("#weather_icon img");
const API_key=""


submitBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const city = inputCity.value.trim();
  if (!city) {
    alert("City name is required");
    return;
  }

  getweather(city);
});

const getweather = async (cityName) => {
  weatherDiv.innerHTML = "<p>Loading weather...</p>";
  submitBtn.disabled = true;
  submitBtn.textContent = "Loading...";
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_key}&units=metric`,
    );
    if (!response.ok) {
      throw new Error("Fetched failed");
    }
    const weather = await response.json();
    const main = weather.weather[0].main;
    const description = weather.weather[0].description;
    const city = weather.name;
    const temp = weather.main.temp;
    const icon = weather.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    weatherIcon.alt = main;
    const humidity = weather.main.humidity;
    const windSpeed = weather.wind.speed;
    const feelsLike = weather.main.feels_like;

    weatherDiv.innerHTML = `
     <h2>The temprature in ${city} is ${temp}°C with ${description}</h2>
     <h3>Humidity: ${humidity}%</h3>
     <h3>Windspeed:${windSpeed} m/s</h3>
     <h3>FeelsLike:${feelsLike}°C</h3>
     `;
  } catch (error) {
    weatherDiv.innerHTML = ` <p>Sorry, Couldn't find that city. Please try again.</p> `;
    console.log(error.message);
  }finally{
  submitBtn.disabled = false;
  submitBtn.textContent = "Search";
  }


};
