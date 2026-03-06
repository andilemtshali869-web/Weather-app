function getWeather(){
    let city = document.getElementById("city").value;
    
    document.getElementById("result").innerHTML = 
        "Weather in " + city + " is sunny ☀️ (demo data)";
}