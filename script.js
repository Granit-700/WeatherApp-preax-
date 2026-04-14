const input = document.querySelector(".search__input");
const icon = document.querySelector(".search__icon");
const button = document.querySelector(".search__button");

input.addEventListener("input", (event) => {
  if (input.value) {
    icon.src = "assets/close.svg";
    button.style.cursor = "pointer";
  } else {
    icon.src = "assets/search.svg";
    button.style.cursor = "default";
  };
  console.log(event.target.value);
});

button.addEventListener('mouseenter', () => {
  if (input.value) {
    icon.src = 'assets/close-hover.svg';
  };
});

button.addEventListener('mouseleave', () => {
  if (input.value) {
    icon.src = 'assets/close.svg';
  };
});

button.addEventListener("click", () => {
  if (input.value) {
    input.value = "";
    icon.src = "assets/search.svg";
  };
});

// Destructuring
const {
  city,
  day,
  time,
  temp,
  weatherText,
  feelTemp,
  humidity,
  pressure,
  visibility,
  sunrise,
  sunset,
  windPower,
} = meteoData;


const setWeatherInfoFields = (selector, value, mod) => {
  // test on valid params
  if (typeof selector !== "string")
    return console.error("selector is not string");

  const element = document.querySelector(`${selector}`);
  if (!element) return console.error(
    `Element not found: ${selector}`
  );

  // set fields
  if (mod) {
    element.textContent = `${value}${mod}`;
  } else {
    element.textContent = `${value}`;
  };
};

// Location
setWeatherInfoFields(".weather-location__city", city);

// Day
setWeatherInfoFields(".weather-location__day", day);

// Time
setWeatherInfoFields(".weather-location__time", time);

// Temp
setWeatherInfoFields(".weather-temp", temp, "°");

// Weather text
setWeatherInfoFields(".weather-condition__text-label", weatherText);

// Feel temp
setWeatherInfoFields(".weather-condition__feels-like", feelTemp);


const setWeatherItemFields = (selector, value, mod) => {
  // test on valid params
  if (typeof selector !== "string")
    return console.error("selector is not string");

  const element = document.querySelector(`.weather-item--${selector}`);
  if (!element) return console.error(
    `Element not found: .weather-item--${selector}`
  );

  // set fields
  if (mod) {
    element.textContent = `${value}${" " + mod}`;
  } else {
    element.textContent = `${value}`;
  };
};

const value = " .weather-item__value";
const label = " .labels-bar p"

// Humidity
setWeatherItemFields(`humidity ${value}`, humidity, "%");

document.querySelector(".weather-item--humidity .progress-bar")
  .style.setProperty('--percent', humidity);

// Pressure
setWeatherItemFields(`pressure ${value}`, pressure.value);
setWeatherItemFields(`pressure ${label}`, pressure.status);


// Visibility
setWeatherItemFields(`visibility ${value}`, visibility.value, "км");
setWeatherItemFields(`visibility ${label}`, visibility.status);

// Sunrise
setWeatherItemFields(`sunrise ${value}`, sunrise.value);
setWeatherItemFields(`sunrise ${label}`, sunrise.status);

// Sunset
setWeatherItemFields(`sunset ${value}`, sunset.value);
setWeatherItemFields(`sunset ${label}`, sunset.status);;

// Wind direction
setWeatherItemFields(`wind ${value}`, windPower.value, "м/с");
setWeatherItemFields(`wind ${label}`, windPower.status);
