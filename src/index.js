import "./reset.css";
import "./style.css";
const weatherApiUrl =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/" +
  "services/timeline/toronto/?key=58NT56MRPTDBUWJVM23B7HDSTXX";

async function doRequest() {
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

doRequest()
  .then((data) => {
    console.log(data);
    const iconCode = data.days[0].icon;
    const iconClass = getWeatherIcon(iconCode);
    document.getElementById("icon").innerHTML =
      `<i class="wi ${iconClass}"></i>`;
  })
  .catch((e) => {
    console.log(detectErrorType(e));
  });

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
    "clear-day": "wi-day-sunny",
    "clear-night": "wi-night-clear",
    "partly-cloudy-day": "wi-day-cloudy",
    "partly-cloudy-night": "wi-night-alt-cloudy",
    cloudy: "wi-cloudy",
    rain: "wi-rain",
    snow: "wi-snow",
    wind: "wi-strong-wind",
    fog: "wi-fog",
  };
  return iconMap[icon] || "wi-day-sunny";
}

function getWeatherBackgroundSrc(state) {
  const backgroundSrc = {
    "clear-day": "sun",
    "partly-cloudy-day": "partly-cloudy",
    "partly-cloudy-night": "partly-cloudy",
    cloudy: "cloudy",
    rain: "rain",
    snow: "snow",
    wind: "strong-wind",
    fog: "fog",
  };
  return backgroundSrc[state];
}
getWeatherBackgroundSrc("state");
