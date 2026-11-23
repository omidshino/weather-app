const root = document.documentElement;
const sunIcon = document.querySelector(".fa-sun");
const moonIcon = document.querySelector(".fa-moon");
const themeButton = document.querySelector("#themeButton");
const city = document.querySelector("#city");
const input = document.querySelector("#cityName");
const weather = document.querySelector("#weather");
const body = document.querySelector("body");
const backgroundImages = [
  "../assets/images/background/cottage-snow.jpg",
  "../assets/images/background/dark-sky-rain.jpg",
  "../assets/images/background/forest-mountainr-cloud.jpg",
  "../assets/images/background/sunflowers-sun.jpg",
];

body.style.backgroundImage = `url('${backgroundImages[Math.floor(Math.random() * backgroundImages.length)]}')`;
const backgroundImageChange = (weatherCondition) => {
  switch (true) {
    case ["sunny", "sun"].some((w) =>
      weatherCondition.weather.toLowerCase().includes(w),
    ):
      body.style.backgroundImage = `url('../assets/images/background/sunflowers-sun.jpg')`;
      break;
    case ["cloudy", "cloud", "overcast", "mist"].some((w) =>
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
      `https://api.weatherapi.com/v1/forecast.json?key=2355fdbaabd24ef1a0c65201261111&q=${cityName.value}&days=3&aqi=no&alerts=yes`,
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

    backgroundImageChange(weatherCondition);

    weatherConditionShow(weatherCondition);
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

  // condition.appendChild(document.createElement("img")).src =
  //   weatherCondition.weatherIcon;
  //
  // condition.appendChild(document.createElement("h2")).textContent =
  //   weatherCondition.weather;

  // condition.innerHTML = data.current.condition.text;
  // console.log(condition.innerHTML);
};
