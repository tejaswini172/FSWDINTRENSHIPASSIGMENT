function showWeather(){

    let city = document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    let temperature = Math.floor(Math.random() * 15) + 20;

    let conditions = ["Sunny ☀️", "Cloudy ☁️", "Rainy 🌧️"];

    let randomCondition =
    conditions[Math.floor(Math.random() * conditions.length)];

    document.getElementById("cityName").innerText =
    "City: " + city;

    document.getElementById("temperature").innerText =
    "Temperature: " + temperature + "°C";

    document.getElementById("condition").innerText =
    "Condition: " + randomCondition;

}