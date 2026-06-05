const apiKey = "09848f61c0b1bdce074ade63885bd6a3";
const cityName = document.getElementById("cityNameInputText");
const searchButton = document.getElementById("searchbutton");
const displayCityName = document.getElementById("cityName");
const displayTemperature = document.getElementById("temprature");
const displayDescription = document.getElementById("description");

searchButton.addEventListener("click", async () => {

    const city = cityName.value;

    if(!city) {
        alert("Enter city name");
        return;
    }

    try{

        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();
        console.log(data);
        displayCityName.textContent = data.name;
        displayTemperature.textContent =`${data.main.temp}°C`;
        displayDescription.textContent = data.weather[0].description;

    } catch(error) {
        alert("something went wrong");
    }


});