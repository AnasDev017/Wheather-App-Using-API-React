function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

let getCityName = document.querySelector(".search")
let showTemp = document.querySelector("#showTemp")
let cityName =  document.querySelector("#cityname")
// let cityName =  "karachi"
let showDate = document.querySelector("#date")
let showHumidity = document.querySelector("#Humidity")
let showWind = document.querySelector("#WindSpeed")
let showPressure = document.querySelector("#Pressure")
let showVisibility = document.querySelector("#Visibility")
let showfeel = document.querySelector("#feellike")

let apiKey = "932a0775642e6a7468962967089e2d39"
let start = ()=>{
    fetch(`https://api.openweathermap.org/data/2.5/weather?&q=${getCityName.value}&units=metric&appid=ca789976e8be9b81f9892af4589a62fd`)
    .then((data) => data.json())
    .then((data) => {
        console.log(data)
        if(data.cod == "400"){
            getCityName.value = "";
            Swal.fire({
             title: "Opps!",
             text: "Please Enter Your City!",
             icon: "error"
           });
        } if(data.cod == "404"){
        getCityName.value = "";
       Swal.fire({
        title: "Opps!",
        text: "City Not Found!",
        icon: "error"
      });
       }else{
        showTemp.innerHTML = data.main.temp.toFixed(0) + "°C";
        showHumidity.innerHTML =  data.main.humidity
        showPressure.innerHTML = data.main.pressure + " hpa"
        showVisibility.innerHTML = data.visibility / 1000 + " km"
        showWind.innerHTML = data.wind.speed + " km/h"
        let date = new Date();
        let options = { year: 'numeric', month: 'long', day: 'numeric' };
        showDate.innerHTML = date.toLocaleDateString('en-US', options)
        showfeel.innerHTML = data.weather[0].main
        cityName.innerHTML = getCityName.value
        getCityName.value = "";
       }
    })
}

