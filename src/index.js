import "./reset.css";
import "./style.css";
import * as elements from "./constants.mjs";
import * as myFiles from "./myFiles.mjs";

let weatherInF = {};
let weatherInC = {};

const defaultWeatherApiUrl =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/" +
  "services/timeline/toronto?key=XRD432JQPANMLZ9QPMA6VEKXX";

fetchData(defaultWeatherApiUrl);
// setTimeout(() => {
//   showStorageCities();
// }, 2500);

elements.bringDataBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const weatherApiUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${elements.userInp.value.trim().toLowerCase()}?key=XRD432JQPANMLZ9QPMA6VEKXX`;

  if (elements.userInp.value.trim() !== "") {
    fetchData(weatherApiUrl);
  }
  setTimeout(() => {
    showStorageCities();
  }, 1000);
});

elements.typeOfData.addEventListener("click", () => {
  if (elements.typeOfData.textContent === "Show in Fahrenheit") {
    displayWeatherData(weatherInF);
    elements.typeOfData.textContent = "Show in Celsius";
  } else {
    displayWeatherData(weatherInC);
    elements.typeOfData.textContent = "Show in Fahrenheit";
  }
});

function fetchData(weatherApiUrl) {
  doRequest(weatherApiUrl)
    .then(({ data, dataCopy }) => {
      weatherInF = structuredClone(data);
      weatherInC = convertDataToCelsius(structuredClone(dataCopy));

      elements.container.style.backgroundImage = `url(${getWeatherBackgroundSrc(data.currentConditions.icon)})`;
      displayWeatherData(convertDataToCelsius(dataCopy));
    })
    .then(() => {
      let myCities = JSON.parse(localStorage.getItem("cities")) || [];
      const newCity =
        elements.userInp.value.trim().toLowerCase() || "zabadanie";
      myCities = myCities.filter(
        (city) => city.toLowerCase() !== newCity.toLowerCase(),
      );
      myCities.push(newCity);
      if (myCities.length > 4) {
        myCities.shift();
      }
      localStorage.setItem("cities", JSON.stringify(myCities));
      elements.userInp.value = "";
    })
    .catch((e) => {
      console.log(detectErrorType(e));
      showErrorModal(detectErrorType(e));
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
  elements.loading.classList.remove("hidden");
  if (!res.ok) {
    elements.loading.classList.add("hidden");
    const error = new Error(res.status);
    error.status = res.status;
    throw error;
  } else {
    elements.loading.classList.add("hidden");
    let res2 = res.clone();
    const data = await res.json();
    const dataCopy = await res2.json();

    return { data, dataCopy };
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

function getWeatherIcon(icon) {
  icon = icon.toLowerCase();
  const iconMap = {
    "clear-day": myFiles.iconSun,
    "clear-night": myFiles.iconMoon,
    "partly-cloudy-day": myFiles.iconCloudyDay,
    "partly-cloudy-night": myFiles.iconPartlyCloudyNight,
    cloudy: myFiles.iconCloudy,
    rain: myFiles.iconRain,
    snow: myFiles.iconSnow,
    wind: myFiles.iconWind,
    fog: myFiles.iconFog,
  };
  return iconMap[icon] || myFiles.iconSun;
}

function getWeatherBackgroundSrc(state) {
  const backgroundSrc = {
    "clear-day": myFiles.sunBackground,
    "clear-night": myFiles.nightBackground,
    "partly-cloudy-day": myFiles.cloudyBackground,
    "partly-cloudy-night": myFiles.nightBackground,
    cloudy: myFiles.cloudyBackground,
    rain: myFiles.rainBackground,
    snow: myFiles.snowBackground,
    wind: myFiles.windyBackground,
    fog: myFiles.fogBackground,
    defaultImg: myFiles.defaultImgBackground,
  };
  return backgroundSrc[state] || myFiles.defaultImgBackground;
}

function getDayShortName(newDate) {
  const formatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  return formatter.format(new Date(newDate));
}

function displayWeatherData(data) {
  // let currentHourTime2 = new Date().getHours();
  let timeParts = data.currentConditions.datetime.split(":");
  let currentHourTime = Number(timeParts[0]);

  elements.address.textContent = data.address;
  elements.tempDegree.textContent = Math.round(data.currentConditions.temp);
  elements.feeling.textContent = Math.round(data.currentConditions.feelslike);
  elements.maxTemp.textContent = Math.round(data.days[0].tempmax) + "°";
  elements.minTemp.textContent = Math.round(data.days[0].tempmin) + "°";

  elements.weatherDescription.textContent = data.description;

  //-------------------------------- Sun
  elements.sunrise.textContent = data.currentConditions.sunrise;
  elements.sunset.textContent = data.currentConditions.sunset;
  elements.sunRange.min = data.currentConditions.sunrise;
  elements.sunRange.max = data.currentConditions.sunset;

  const sunriseٍInSeconds = convertTimeToSeconds(
    data.currentConditions.sunrise,
  );
  const sunrsetInSeconds = convertTimeToSeconds(data.currentConditions.sunset);
  const correntTimeInSeconds = convertTimeToSeconds(new Date().toTimeString());
  const sunLocatiion =
    (correntTimeInSeconds - sunriseٍInSeconds) /
    (sunrsetInSeconds - sunriseٍInSeconds);

  elements.sunRange.value = sunLocatiion * 100;

  //--------------------------------  Moon

  const moonState = Math.round(data.currentConditions.moonphase * 100);

  elements.moonRange.min = 0;
  elements.moonRange.max = 100;
  elements.moonRange.value = moonState;
  elements.moonphase.textContent = moonState + "%";

  //------------------------- 5 hours

  //----Hours
  elements.nextHour.textContent = (currentHourTime + 1) % 24;

  for (let i = 2; i < 6; i++) {
    elements[`next${i}Hours`].textContent = (currentHourTime + i) % 24;
  }

  //----icon
  elements.nextHourIcon.src = getWeatherIcon(
    data.days[0].hours[(currentHourTime + 1) % 24].icon,
  );
  for (let i = 2; i < 6; i++) {
    elements[`next${i}HoursIcon`].src = getWeatherIcon(
      data.days[0].hours[(currentHourTime + i) % 24].icon,
    );
  }

  //------- temp
  elements.nextHourTemp.textContent = Math.round(
    data.days[0].hours[(currentHourTime + 1) % 24].temp,
  );

  for (let i = 2; i < 6; i++) {
    elements[`next${i}HoursTemp`].textContent = Math.round(
      data.days[0].hours[(currentHourTime + i) % 24].temp,
    );
  }

  //------------------------------7 days
  //---------Days Name
  elements.nextday.textContent = getDayShortName(data.days[1].datetime);

  for (let i = 2; i < 8; i++) {
    elements[`next${i}day`].textContent = getDayShortName(
      data.days[i].datetime,
    );
  }

  //--------- icon
  elements.nextdayIcon.src = getWeatherIcon(data.days[1].icon);

  for (let i = 2; i < 8; i++) {
    elements[`next${i}dayIcon`].src = getWeatherIcon(data.days[i].icon);
  }

  //-------min max temp
  elements.nextdayMinTemp.textContent = Math.round(data.days[0].tempmin);
  elements.nextdayMaxTemp.textContent = Math.round(data.days[0].tempmax);

  for (let i = 1; i < 7; i++) {
    elements[`next${i + 1}dayMinTemp`].textContent = Math.round(
      data.days[i].tempmin,
    );
    elements[`next${i + 1}dayMaxTemp`].textContent = Math.round(
      data.days[i].tempmax,
    );
  }
}

function convertDataToCelsius(dataCopyArg) {
  // let currentHourTime = new Date().getHours();
  let timeParts = dataCopyArg.currentConditions.datetime.split(":");
  let currentHourTime = Number(timeParts[0]);

  dataCopyArg.currentConditions.temp = toCelsius(
    dataCopyArg.currentConditions.temp,
  );
  dataCopyArg.currentConditions.feelslike = toCelsius(
    dataCopyArg.currentConditions.feelslike,
  );
  dataCopyArg.days[0].tempmax = toCelsius(dataCopyArg.days[0].tempmax);
  dataCopyArg.days[0].tempmin = toCelsius(dataCopyArg.days[0].tempmin);
  for (let i = 1; i < 6; i++) {
    dataCopyArg.days[0].hours[(currentHourTime + i) % 24].temp = toCelsius(
      dataCopyArg.days[0].hours[(currentHourTime + i) % 24].temp,
    );
  }
  for (let i = 1; i < 7; i++) {
    dataCopyArg.days[i].tempmin = toCelsius(dataCopyArg.days[i].tempmin);
    dataCopyArg.days[i].tempmax = toCelsius(dataCopyArg.days[i].tempmax);
  }
  return dataCopyArg;
}

function toCelsius(property) {
  return Math.round(((property - 32) * 5) / 9);
}

function convertTimeToSeconds(time) {
  let arr = time.split(":");
  arr[0] = parseInt(arr[0]);
  arr[1] = parseInt(arr[1]);
  arr[2] = parseInt(arr[2]);

  const hoursToMinutes = arr[0] * 60; // 6 h => 360 m
  const totalMinutes = hoursToMinutes + arr[1];
  const totalSeconds = totalMinutes * 60 + arr[2];
  return totalSeconds;
}

async function showStorageCities() {
  const cities = JSON.parse(localStorage.getItem("cities")) || [];

  const cityWeatherApiUrl0 = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cities[0]}?key=GJ387VQWRSSKQB5FPFT2PQWZJ`;
  const cityWeatherApiUrl1 = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cities[1]}?key=XRD432JQPANMLZ9QPMA6VEKXX`;
  const cityWeatherApiUrl2 = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cities[2]}?key=XRD432JQPANMLZ9QPMA6VEKXX`;
  const cityWeatherApiUrl3 = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cities[3]}?key=GJ387VQWRSSKQB5FPFT2PQWZJ`;

  await delay(1000);

  // await delay(1000);
  // await fetchCardData(cityWeatherApiUrl0, 0);
  // console.log(1);

  // await delay(1000);
  // await fetchCardData(cityWeatherApiUrl1, 1);
  // console.log(2);

  // await delay(1000);
  // await fetchCardData(cityWeatherApiUrl2, 2);
  // console.log(3);

  // await delay(1000);
  // await fetchCardData(cityWeatherApiUrl3, 3);
  // console.log(4);

  await fetchCardData(cityWeatherApiUrl0, 0)
    .then(async () => {
      await delay(1000);
      await fetchCardData(cityWeatherApiUrl1, 1);
    })
    .then(async () => {
      await delay(1000);
      await fetchCardData(cityWeatherApiUrl2, 2);
    })
    .then(async () => {
      await delay(1000);
      await fetchCardData(cityWeatherApiUrl3, 3);
    })
    .catch((e) => {
      console.log(e);
    });
}

function fetchCardData(weatherApiUrl, index) {
  return new Promise((resolve, reject) => {
    doRequest(weatherApiUrl)
      .then(({ data, dataCopy }) => {
        elements[`City${index}Container`].style.backgroundImage =
          `url(${getWeatherBackgroundSrc(data.currentConditions.icon)})`;

        displayCardsWeatherData(convertDataToCelsius(dataCopy), index);
        resolve(data);
      })
      .catch((e) => {
        console.log(detectErrorType(e));
        reject(e);
      });
  });
}

function displayCardsWeatherData(data, index) {
  elements[`cardCity${index}`].textContent = data.address;
  elements[`city${index}Temp`].textContent = Math.round(
    data.currentConditions.temp,
  );
  elements[`city${index}Icon`].textContent = getWeatherIcon(
    data.currentConditions.icon,
  );
}

function showErrorModal(msg) {
  elements.modalMessage.textContent = msg;
  elements.errorModal.classList.remove("hidden");
}

elements.closeModal.addEventListener("click", () => {
  elements.errorModal.classList.add("hidden");
  elements.userInp.value = "";
});

elements.errorModal.addEventListener("click", (e) => {
  if (e.target === elements.errorModal) {
    elements.errorModal.classList.add("hidden");
  }
});

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
