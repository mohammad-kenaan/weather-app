const userInp = document.querySelector("#user-inp");
const typeOfData = document.querySelector("#convert-data");
const address = document.querySelector("#city");
const tempDegree = document.querySelector("#temp-degree");
const feeling = document.querySelector("#feeling");
const maxTemp = document.querySelector("#max-temp");
const minTemp = document.querySelector("#min-temp");

const weatherDescription = document.querySelector("#weather-description");

const nextHour = document.querySelector("#next-hour");
const nextHourIcon = document.querySelector("#next-hour-icon");
const nextHourTemp = document.querySelector("#next-hour-temp");

const next2Hours = document.querySelector("#next-2-hours");
const next2HoursIcon = document.querySelector("#next-2-hours-icon");
const next2HoursTemp = document.querySelector("#next-2-hours-temp");

const next3Hours = document.querySelector("#next-3-hours");
const next3HoursIcon = document.querySelector("#next-3-hours-icon");
const next3HoursTemp = document.querySelector("#next-3-hours-temp");

const next4Hours = document.querySelector("#next-4-hours");
const next4HoursIcon = document.querySelector("#next-4-hours-icon");
const next4HoursTemp = document.querySelector("#next-4-hours-temp");

const next5Hours = document.querySelector("#next-5-hours");
const next5HoursIcon = document.querySelector("#next-5-hours-icon");
const next5HoursTemp = document.querySelector("#next-5-hours-temp");
//------------days

const nextday = document.querySelector("#next-day");
const nextdayIcon = document.querySelector("#next-day-icon");
const nextdayMinTemp = document.querySelector("#next-day-min-temp");
const nextdayMaxTemp = document.querySelector("#next-day-max-temp");

const next2day = document.querySelector("#next-2-days");
const next2dayIcon = document.querySelector("#next-2-days-icon");
const next2dayMinTemp = document.querySelector("#next-2-days-min-temp");
const next2dayMaxTemp = document.querySelector("#next-2-days-max-temp");

const next3day = document.querySelector("#next-3-days");
const next3dayIcon = document.querySelector("#next-3-days-icon");
const next3dayMinTemp = document.querySelector("#next-3-days-min-temp");
const next3dayMaxTemp = document.querySelector("#next-3-days-max-temp");

const next4day = document.querySelector("#next-4-days");
const next4dayIcon = document.querySelector("#next-4-days-icon");
const next4dayMinTemp = document.querySelector("#next-4-days-min-temp");
const next4dayMaxTemp = document.querySelector("#next-4-days-max-temp");

const next5day = document.querySelector("#next-5-days");
const next5dayIcon = document.querySelector("#next-5-days-icon");
const next5dayMinTemp = document.querySelector("#next-5-days-min-temp");
const next5dayMaxTemp = document.querySelector("#next-5-days-max-temp");

const next6day = document.querySelector("#next-6-days");
const next6dayIcon = document.querySelector("#next-6-days-icon");
const next6dayMinTemp = document.querySelector("#next-6-days-min-temp");
const next6dayMaxTemp = document.querySelector("#next-6-days-max-temp");

const next7day = document.querySelector("#next-7-days");
const next7dayIcon = document.querySelector("#next-7-days-icon");
const next7dayMinTemp = document.querySelector("#next-7-days-min-temp");
const next7dayMaxTemp = document.querySelector("#next-7-days-max-temp");

// sun
const sunrise = document.querySelector("#sunrise");
const sunset = document.querySelector("#sunset");
const sunRange = document.querySelector(".sun-range");

//moon
const moonphase = document.querySelector("#moonrise");
const moonRange = document.querySelector("#moon-range");

// sidebar
//onst cardAddress = document.querySelector("#");
const container = document.querySelector(".container");
const bringDataBtn = document.querySelector("#bring-data");

const cardCity0 = document.querySelector("#card-city-1");
const cardCity1 = document.querySelector("#card-city-2");
const cardCity2 = document.querySelector("#card-city-3");
const cardCity3 = document.querySelector("#card-city-4");

const city0Temp = document.querySelector("#city-1-temp");
const city1Temp = document.querySelector("#city-2-temp");
const city2Temp = document.querySelector("#city-3-temp");
const city3Temp = document.querySelector("#city-4-temp");

const city0Icon = document.querySelector("#city-1-icon");
const city1Icon = document.querySelector("#city-2-icon");
const city2Icon = document.querySelector("#city-3-icon");
const city3Icon = document.querySelector("#city-4-icon");

const City0Container = document.querySelector("#city-1-container");
const City1Container = document.querySelector("#city-2-container");
const City2Container = document.querySelector("#city-3-container");
const City3Container = document.querySelector("#city-4-container");

const myCities = ["toronto", "bradforf", "damascus", "alberta"];
localStorage.setItem("cities", JSON.stringify(myCities));

const closeModal = document.querySelector("#close-modal");
const modalMessage = document.querySelector("#modal-message");
const errorModal = document.querySelector("#error-modal");

const loading = document.querySelector("#loading");

export {
  loading,
  errorModal,
  modalMessage,
  closeModal,
  cardCity0,
  city0Temp,
  city0Icon,
  City0Container,
  City1Container,
  City2Container,
  City3Container,
  cardCity1,
  cardCity2,
  cardCity3,
  city1Temp,
  city2Temp,
  city3Temp,
  city1Icon,
  city2Icon,
  city3Icon,
  typeOfData,
  container,
  userInp,
  bringDataBtn,
  address,
  tempDegree,
  feeling,
  maxTemp,
  minTemp,
  weatherDescription,
  nextHour,
  nextHourIcon,
  nextHourTemp,
  next2Hours,
  next2HoursIcon,
  next2HoursTemp,
  next3Hours,
  next3HoursIcon,
  next3HoursTemp,
  next4Hours,
  next4HoursIcon,
  next4HoursTemp,
  next5Hours,
  next5HoursIcon,
  next5HoursTemp,
  nextday,
  nextdayIcon,
  nextdayMinTemp,
  nextdayMaxTemp,
  next2day,
  next2dayIcon,
  next2dayMinTemp,
  next2dayMaxTemp,
  next3day,
  next3dayIcon,
  next3dayMinTemp,
  next3dayMaxTemp,
  next4day,
  next4dayIcon,
  next4dayMinTemp,
  next4dayMaxTemp,
  next5day,
  next5dayIcon,
  next5dayMinTemp,
  next5dayMaxTemp,
  next6day,
  next6dayIcon,
  next6dayMinTemp,
  next6dayMaxTemp,
  next7day,
  next7dayIcon,
  next7dayMinTemp,
  next7dayMaxTemp,
  sunrise,
  sunset,
  sunRange,
  moonphase,
  moonRange,
};

// key 1 = XRD432JQPANMLZ9QPMA6VEKXX
// key 2 = 58NT56MRPTDBUWJVM23B7HDST
// key 3 = GJ387VQWRSSKQB5FPFT2PQWZJ
