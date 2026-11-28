const root = document.documentElement;
const sunIcon = document.querySelector(".fa-sun");
const moonIcon = document.querySelector(".fa-moon");
const themeButton = document.querySelector("#themeButton");
const city = document.querySelector("#city");
const input = document.querySelector("#cityName");
const weather = document.querySelector("#weather");

// change background image
const body = document.querySelector("body");
const backgroundImages = [
  "../assets/images/background/cottage-snow.jpg",
  "../assets/images/background/dark-sky-rain.jpg",
  "../assets/images/background/forest-mountainr-cloud.jpg",
  "../assets/images/background/sunflowers-sun.jpg",
];

// forecast hidden at first
const hourlyForcastContainer = document.querySelector("#hourly_forecast");
const hourlyForcastWrapper = document.querySelector(
  "#hourly_forecast .swiper-wrapper",
);
const dailyForcastContainer = document.querySelector("#daily_forecast");

// background image change according to the weather condition
body.style.backgroundImage = `url('${backgroundImages[Math.floor(Math.random() * backgroundImages.length)]}')`;
const backgroundImageChange = (weatherCondition) => {
  switch (true) {
    case ["sunny", "sun"].some((w) =>
      weatherCondition.weather.toLowerCase().includes(w),
    ):
      body.style.backgroundImage = `url('../assets/images/background/sunflowers-sun.jpg')`;
      break;
    case ["cloudy", "cloud", "overcast", "mist", "haze"].some((w) =>
      weatherCondition.weather.toLowerCase().includes(w),
    ):
      body.style.backgroundImage = `url('../assets/images/background/forest-mountainr-cloud.jpg')`;
      break;
    case ["rainy", "rain"].some((w) =>
      weatherCondition.weather.toLowerCase().includes(w),
    ):
      body.style.backgroundImage = `url('../assets/images/background/dark-sky-rain.jpg')`;
      break;
    case ["snow", "snowy"].some((w) =>
      weatherCondition.weather.toLowerCase().includes(w),
    ):
      body.style.backgroundImage = `url('../assets/images/background/cottage-snow.jpg')`;
      break;
  }
};

// default system theme
const themeAutoDetection = () => {
  const theme = matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
  if (theme == "dark") {
    sunIcon.style.display = "";
    moonIcon.style.display = "none";
  } else if (theme == "light") {
    moonIcon.style.display = "";
    sunIcon.style.display = "none";
  }
};
themeAutoDetection();

// change system theme
let deviceTheme = window.matchMedia("(prefers-color-scheme: light)").matches
  ? "light"
  : "dark";
themeButton.addEventListener("click", () => {
  if (deviceTheme == "dark") {
    root.dataset.theme = "light";
    deviceTheme = "light";
    sunIcon.style.display = "none";
    moonIcon.style.display = "";
  } else if (deviceTheme == "light") {
    root.dataset.theme = "dark";
    sunIcon.style.display = "";
    moonIcon.style.display = "none";
    deviceTheme = "dark";
  }
});

// fetch weather data
city.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=2355fdbaabd24ef1a0c65201261111&q=${cityName.value}&days=7&aqi=no&alerts=yes`,
    );
    if (!res.ok) throw new Error(`HTTPS ${res.status}`);
    const data = await res.json();

    console.log(data);

    const weatherCondition = {
      weather: data.current.condition.text,
      weatherIcon: data.current.condition.icon,
      rainChance: data.current.chance_of_rain,
      snowChance: data.current.chance_of_snow,
      tempreture: data.current.temp_c,
      cloud: data.current.cloud,
      humidity: data.current.humidity,
      wind: data.current.wind_kph,
    };

    const weatherForecast = {
      forecastDay: data.forecast.forecastday,
      forecastHour: data.forecast.forecastday[0].hour,
    };

    console.log(weatherForecast.forecastDay);
    console.log(weatherForecast.forecastHour);

    backgroundImageChange(weatherCondition);

    weatherConditionShow(weatherCondition);

    weatherForecastShow(weatherForecast);
  } catch (error) {
    console.log(error);
  }
});

//weather section
const weatherConditionShow = (weatherCondition) => {
  weather.style.display = "flex";

  // condition
  const condition = document.querySelector(".condition h2");
  const conditionImg = document.querySelector(".condition img");
  condition.innerHTML = weatherCondition.weather;
  conditionImg.src = weatherCondition.weatherIcon;

  //tempreture
  const tempreture = document.querySelector(".tempreture h2");
  tempreture.innerHTML = `${weatherCondition.tempreture}℃`;
  //cloud
  const cloud = document.querySelector(".cloud h2");
  cloud.innerHTML = `${weatherCondition.cloud}%`;

  //humidity
  const humidity = document.querySelector(".humidity h2");

  humidity.innerHTML = `${weatherCondition.humidity}%`;
  //wind
  const wind = document.querySelector(".wind h2");
  wind.innerHTML = `${weatherCondition.wind} km/h`;
};

// weather forecsat show
const weatherForecastShow = (weatherForecast) => {
  hourlyForcastContainer.style.display = "flex";
  for (let i = 0; i < weatherForecast.forecastHour.length; i++) {
    const hourlyCondition = weatherForecast.forecastHour[i];

    //swiper slide container or parent div
    const swiperHourly = document.createElement("div");
    swiperHourly.classList.add("swiper-slide");

    // child 1 div
    const hourlyForecastTime = document.createElement("div");
    hourlyForecastTime.innerHTML = hourlyCondition.time;

    // child 2 div
    const hourlyForecastConditionIcon = document.createElement("img");
    hourlyForecastConditionIcon.src = hourlyCondition.condition.icon;

    // child 3 div
    const hourlyForecastCondition = document.createElement("div");
    hourlyForecastCondition.classList.add("hourly-forecast-condition");

    const hourlyForecastConditionDegree = document.createElement("div");
    hourlyForecastConditionDegree.innerHTML = hourlyCondition.temp_c + "℃";

    hourlyForcastWrapper.appendChild(swiperHourly);
    swiperHourly.appendChild(hourlyForecastCondition);

    hourlyForecastCondition.appendChild(hourlyForecastTime);
    hourlyForecastCondition.appendChild(hourlyForecastConditionIcon);
    hourlyForecastCondition.appendChild(hourlyForecastConditionDegree);
    // swiperHourly.innerHTML = i;

    console.log(swiperHourly);
    console.log(hourlyCondition);
  }
  dailyForcastContainer.style.display = "flex";
  console.log("data", weatherForecast);
};

const swiper = new Swiper(".swiper", {
  slidesPerView: 2.5,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
