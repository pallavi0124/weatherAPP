const apiKey="3bead54e4330ca77520d268373601e3f";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");

async function checkWeather(city){
    const response=await fetch(apiUrl + city +`&appid=${apiKey}`);
    
    if(response.status==404){
        document.querySelector(".error").style.display ="block";
        document.querySelector(".weather").style.display ="none";
    }else{
          var data=await response.json();
     
    
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
    const condition = data.weather[0].main.toLowerCase();
    if(condition=="clouds"){
        weatherIcon.src="images/clouds.png";
    }
    else if(condition=="rain"){
        weatherIcon.src="images/rain.png";
    }
    else if(condition=="drizzle"){
        weatherIcon.src="images/drizzle.png";
    }
    else if(condition=="mist"){
        weatherIcon.src="images/mist.png";
    } 
     else if(condition=="snow"){
        weatherIcon.src="images/snow.png";
    } 

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display ="none";
    }

}   
searchBtn.addEventListener("click",()=>{
 checkWeather(searchBox.value);
})
