import "./reset.css";
import "./style.css";
import * as elements from "./constants.mjs";
import iconSun from "./images/background-icons/sun.svg";
import iconMoon from "./images/background-icons/moon.svg";
import iconFog from "./images/background-icons/fog.svg";
import iconRain from "./images/background-icons/rain.svg";
import iconSnow from "./images/background-icons/snow.svg";
import iconWind from "./images/background-icons/windy.svg";
import cloudyBackground from "./images/background-images/cloudy-w1024-h1535.webp";
import defaultImgBackground from "./images/background-images/default-img-w1024-h1535.webp";
import fogBackground from "./images/background-images/fog-w1024-h1535.webp";
import nightBackground from "./images/background-images/night-w1024-h1535.webp";
import rainBackground from "./images/background-images/rain-w1024-h1535.webp";
import snowBackground from "./images/background-images/snow-w1024-h1535.webp";
import sunBackground from "./images/background-images/sun-w1024-h1535.webp";
import windyBackground from "./images/background-images/wind-w1024-h1535.webp";

const defaultWeatherApiUrl =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/" +
  "services/timeline/Damascus/?key=58NT56MRPTDBUWJVM23B7HDST";

fetchData(defaultWeatherApiUrl);

elements.bringDataBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const weatherApiUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${elements.userInp.value.trim().toLowerCase()}/?key=58NT56MRPTDBUWJVM23B7HDST`;

  fetchData(weatherApiUrl);
});

function fetchData(weatherApiUrl) {
  doRequest(weatherApiUrl)
    .then((data) => {
      console.log(data);
      elements.container.style.backgroundImage = `url(${getWeatherBackgroundSrc(data.currentConditions.icon)})`;
      elements.container.style.backgroundImage = `url(${getWeatherBackgroundSrc("clear-day")})`;

      displayWeatherData(data);
      elements.userInp.value = "";
    })
    .catch((e) => {
      console.log(detectErrorType(e));
    });
}

async function doRequest(weatherApiUrl) {
  // const controller = new AbortController();
  const reqHeaders = {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    // signal: controller.signal,
  };

  const res = await fetch(weatherApiUrl, reqHeaders);

  if (!res.ok) {
    const error = new Error(res.status);
    error.status = res.status;
    throw error;
  } else {
    const data = await res.json();
    return data;
  }
}

function detectErrorType(err) {
  console.log(err instanceof TypeError);
  console.log(err.name);
  console.log(err.message);
  if (err.status === 400) {
    return "The city you're requesting is not available in our API. Please check the city name and try again";
  } else if (err.status === 401) {
    return "Your API key is invalid. Please check and try again";
  } else if (err.status === 406) {
    return "There is an error in your request configuration or headers";
  } else if (err.name === TypeError && err.message === "Failed to fetch") {
    return "Network error. Please check your internet connection.";
  } else {
    return "Something went wrong. Please try again.";
  }
}

//------------------------------

function getWeatherIcon(icon) {
  const iconMap = {
    "clear-day": iconSun,
    "clear-night": iconMoon,
    "partly-cloudy-day": iconSun,
    "partly-cloudy-night": iconMoon,
    cloudy: iconFog,
    rain: iconRain,
    snow: iconSnow,
    wind: iconWind,
    fog: iconFog,
  };
  return iconMap[icon] || "iconSun";
}

function getWeatherBackgroundSrc(state) {
  const backgroundSrc = {
    "clear-day": sunBackground,
    "partly-cloudy-day": cloudyBackground,
    "partly-cloudy-night": nightBackground,
    cloudy: cloudyBackground,
    rain: rainBackground,
    snow: snowBackground,
    wind: windyBackground,
    fog: fogBackground,
    defaultImg: defaultImgBackground,
  };
  return backgroundSrc[state];
}

function displayWeatherData(data) {
  let currentHourTime = new Date().getHours();

  elements.address.textContent = data.address;
  elements.tempDegree.textContent = data.currentConditions.temp;
  elements.feeling.textContent = data.currentConditions.feelslike;
  elements.maxTemp.textContent = data.days[0].tempmax + "°";
  elements.minTemp.textContent = data.days[0].tempmin + "°";

  elements.weatherDescription.textContent = data.description;

  //---------- 5 hours

  elements.nextHour.textContent = (currentHourTime + 1) % 24;

  for (let i = 2; i < 6; i++) {
    elements[`next${i}Hours`].textContent = (currentHourTime + i) % 24;
  }

  // elements.next2Hours.textContent = (currentHourTime + 2) % 24;
  // elements.next3Hours.textContent = (currentHourTime + 3) % 24;
  // elements.next4Hours.textContent = (currentHourTime + 4) % 24;
  // elements.next5Hours.textContent = (currentHourTime + 5) % 24;

  //----icon
  elements.nextHourIcon.src = getWeatherIcon(
    data.days[0].hours[(currentHourTime + 1) % 24].icon,
  );

  for (let i = 2; i < 6; i++) {
    elements[`next${i}HoursIcon`].src = getWeatherIcon(
      data.days[0].hours[(currentHourTime + i) % 24].icon,
    );
  }

  // elements.next2HoursIcon.src = getWeatherIcon(
  //   data.days[0].hours[(currentHourTime + 2) % 24].icon,
  // );
  // elements.next3HoursIcon.src = getWeatherIcon(
  //   data.days[0].hours[(currentHourTime + 3) % 24].icon,
  // );

  // elements.next4HoursIcon.src = getWeatherIcon(
  //   data.days[0].hours[(currentHourTime + 4) % 24].icon,
  // );

  // elements.next5HoursIcon.src = getWeatherIcon(
  //   data.days[0].hours[(currentHourTime + 5) % 24].icon,
  // );

  //------- temp
  elements.nextHourTemp.textContent = data.days[0].hours[1].temp;

  for (let i = 2; i < 6; i++) {
    elements[`next${i}HoursTemp`].textContent = data.days[0].hours[i].temp;
  }

  // elements.next2HoursTemp.textContent = data.days[0].hours[2].temp;
  // elements.next3HoursTemp.textContent = data.days[0].hours[3].temp;
  // elements.next4HoursTemp.textContent = data.days[0].hours[4].temp;
  // elements.next5HoursTemp.textContent = data.days[0].hours[5].temp;

  //----------7 days

  elements.nextday.textContent = getDayShortName(data.days[0].datetime);

  for (let i = 1; i < 7; i++) {
    elements[`next${i + 1}day`].textContent = getDayShortName(
      data.days[0].datetime,
    );
  }

  //elements.next2day.textContent = getDayShortName(data.days[1].datetime);
  //elements.next3day.textContent = getDayShortName(data.days[2].datetime);
  //elements.next4day.textContent = getDayShortName(data.days[3].datetime);
  //elements.next5day.textContent = getDayShortName(data.days[4].datetime);
  //elements.next6day.textContent = getDayShortName(data.days[5].datetime);
  //elements.next7day.textContent = getDayShortName(data.days[6].datetime);

  //--------- icon
  elements.nextdayIcon.src = getWeatherIcon(data.days[0].icon);

  for (let i = 1; i < 7; i++) {
    elements[`next${i + 1}dayIcone`].src = getWeatherIcon(data.days[i].icon);
  }

  //elements.next2dayIcone.src = getWeatherIcon(data.days[1].icon);
  //elements.next3dayIcone.src = getWeatherIcon(data.days[2].icon);
  //elements.next4dayIcone.src = getWeatherIcon(data.days[3].icon);
  //elements.next5dayIcone.src = getWeatherIcon(data.days[4].icon);
  //elements.next6dayIcone.src = getWeatherIcon(data.days[5].icon);
  //elements.next7dayIcone.src = getWeatherIcon(data.days[6].icon);

  //-------min max temp
  elements.nextdayMinTemp.textContent = data.days[0].tempmin;
  elements.nextdayMaxTemp.textContent = data.days[0].tempmax;

  for (let i = 1; i < 13; i++) {
    elements[`next${i + 1}dayMinTemp`].textContent = data.days[i].tempmin;
    elements[`next${i + 1}dayMaxTemp`].textContent = data.days[i].tempmax;
  }

  // elements.next2dayMinTemp.textContent = data.days[1].tempmin;
  // elements.next2dayMaxTemp.textContent = data.days[1].tempmax;
  // elements.next3dayMinTemp.textContent = data.days[2].tempmin;
  // elements.next3dayMaxTemp.textContent = data.days[2].tempmax;
  // elements.next4dayMinTemp.textContent = data.days[3].tempmin;
  // elements.next4dayMaxTemp.textContent = data.days[3].tempmax;
  // elements.next5dayMinTemp.textContent = data.days[4].tempmin;
  // elements.next5dayMaxTemp.textContent = data.days[4].tempmax;
  // elements.next6dayMinTemp.textContent = data.days[5].tempmin;
  // elements.next6dayMaxTemp.textContent = data.days[5].tempmax;
  // elements.next7dayMinTemp.textContent = data.days[6].tempmin;
  // elements.next7dayMaxTemp.textContent = data.days[6].tempmax;

  // moon
  elements.sunrise.textContent = data.currentConditions.sunrise;
  elements.sunset.textContent = data.currentConditions.sunset;
  elements.moonphase.textContent = data.currentConditions.moonphase;
}

function getDayShortName(newDate) {
  const formatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  return formatter.format(new Date(newDate));
}
