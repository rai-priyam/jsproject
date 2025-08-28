document.addEventListener('DOMContentLoaded',()=>{
  const cityInput = document.getElementById('city-input');
  const getWeatherBtn = document.getElementById('get-weather-btn');
  const weatherInfo = document.getElementById('weather-info');
  const cityName = document.getElementById('city-name');
  const temperature = document.getElementById('temperature');
  const description = document.getElementById('description');
  const errorMessage = document.getElementById('error-message');

const API_KEY = "63fd1943f8a568470437dabdd66c516e";

  getWeatherBtn.addEventListener('click', async()=>{
    const city =  cityInput.value.trim();
    if(!city) return;
    // there may be an error fetching data
    // server(database) is mostly far away
    
    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
      
    } catch (error) {
      showerrror();
      console.error(error);
    }

  })

  async function fetchWeatherData(city){
    const url = `http://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    //console.log( "response is", response);
    //console.log(typeof response);
    if(!response.ok){
      throw new Error("city not found");
    }
    const data = await response.json();

    console.log(data);
    return data;
  }


  function displayWeatherData (data){
     const {name,main,weather} = data;
     cityName.textContent = name;
     temperature.textContent = `Temperature is ${main.temp}`;
     description.textContent = `Weather is ${weather[0].description}`;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");


  }

  function showerrror(){
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");

  }





})