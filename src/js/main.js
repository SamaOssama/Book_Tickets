// function showView(id) {
//   let views = document.querySelectorAll(".view");
//   for (let i = 0; i < views.length; i++) {
//     views[i].classList.remove("active");
//   }
//   let selectedView = document.getElementById(id);
//   selectedView.classList.add("active");
// }

// let Buttons = document.querySelectorAll("[data-view]");
// for (let i = 0; i < Buttons.length; i++) {
//   Buttons[i].addEventListener("click", function (e) {
//     e.preventDefault();
//     let viewId = this.dataset.view; // نجيب قيمة data-view
//     showView(viewId);
//   });
// }
/**  خدي بالك يا سما انتي فوق مكنتيش مهندله حته ال  اكتيف */
function showView(id, button) {
  //  نغير الصفحات
  let views = document.querySelectorAll(".view");
  views.forEach((v) => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  // = نغير الـ active على sidebar buttons
  let buttons = document.querySelectorAll("[data-view]");
  buttons.forEach((b) => b.classList.remove("active"));
  button.classList.add("active");
}

let Buttons = document.querySelectorAll("[data-view]");
Buttons.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    let viewId = this.dataset.view;
    showView(viewId, this); // نبعت الـ button اللي اتدوس عليه
  });
});

function splitDate(dateString) {
  let parts = dateString.split("-");

  return {
    year: parts[0],
    month: parts[1],
    day: parts[2],
  };
}

async function getCountries() {
  try {
    let response = await fetch(
      "https://date.nager.at/api/v3/AvailableCountries",
    );
    let data = await response.json();

    let countryinput = document.getElementById("global-country");

    let cartone = "";
    for (let i = 0; i < data.length; i++) {
      cartone += `
         <option value="${data[i].countryCode}">${data[i].name}</option>
        `;
    }

    countryinput.innerHTML += cartone; // خدي بالك اصلا كان فيها كلمه select country معمول لها selected in html
  } catch (error) {
    console.error("Error fetching countries:", error);
  }
}

/** المشكلة هنا كانت في ان انا كل ما ادوس علي السيليكت يروح ينادي ال
 *  الapi ف كانت ف يروح يحط ال اوبشنز من جديد
 */
// document
//   .getElementById("global-country")
//   .addEventListener("click", getCountries);

getCountries();

/**علشان اجيب المحافظات بتاعت كل بلد */

async function getCities() {
  document
    .getElementById("global-country")
    .addEventListener("change", async function () {
      let countryCode =
        this
          .value; /**سما خدي بالك هنا لما تغيري البلد في السيليكت بتاع البلد هيخزن الكو د */

      try {
        let res = await fetch(
          `https://restcountries.com/v3.1/alpha/${countryCode}`,
        );
        let data = await res.json();
        let cityinput = document.getElementById("global-city");
        // cityinput.innerHTML = `<option value="" selected>Select City</option>`; // نمسح أي حاجة موجودة

        let cartone = "";
        for (let i = 0; i < data.length; i++) {
          cartone += `
         <option value="${data[i].capital[i]}">${data[i].capital[i]}</option>
        `;
        }

        cityinput.innerHTML = cartone;
      } catch (error) {
        console.log("Error ya samaaa", error);
      }
    });
}
// document.getElementById("global-city").addEventListener("click", getCities);
getCities();

async function getcard_undercountry(countryCode) {
  let res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
  let data = await res.json();
  let cartona_of_card = "";
  // let cartona_of_country_info = "";

  for (let i = 0; i < data.length; i++) {
    cartona_of_card += `
      <div class="selected-flag">
                    <img
                      id="selected-country-flag"
                      src="${data[i].flags.png}"
                      alt="${data[i].name}"
                    />
                  </div>
                  <div class="selected-info">
                    <span
                      class="selected-country-name"
                      id="selected-country-name"
                      >${data[i].name.common}</span
                    >
                    <span class="selected-city-name" id="selected-city-name"
                      >•${data[i].capital[i]} </span
                    >
                  </div>
                  <button class="clear-selection-btn" id="clear-selection-btn">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
    `;
  }
  document.getElementById("selected-destination").innerHTML = cartona_of_card;
}

/** take cara ya sama an de htkon the country info alhoa under the card  */

async function get_CountryInformation(countryCode) {
  let res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
  let data = await res.json();

  let cartona_of_country_info = "";

  /*الفي اخر ال داشبورد neighbours  بتاعت جزء ال  */
  let Neighbors = "";
  for (let j = 0; j < data[0].borders.length; j++) {
    Neighbors += `<span class="extra-tag border-tag">${data[0].borders[j]}</span>`;
  }

  /**======================================================================= */

  /**  خدي بالك يا سماااااا مكنتيش تعرفيهااا */
  let code = Object.keys(data[0].currencies)[0];
  let info = data[0].currencies[code];
  /**======================================================================= */

  let lang_code = Object.keys(data[0].languages)[0];
  let langValue = data[0].languages[lang_code];
  /**======================================================================= */
  for (let i = 0; i < data.length; i++) {
    cartona_of_country_info += `


              <div id="dashboard-country-info" class="dashboard-country-info">
                <div class="dashboard-country-header">
                  <img
                    src="${data[i].flags.png}"
                    alt="${data[i].name}"
                    class="dashboard-country-flag"
                  />
                  <div class="dashboard-country-title">
                    <h3>${data[i].name.common}</h3>
                    <p class="official-name">${data[i].name.official}</p>
                    <span class="region"
                      ><i class="fa-solid fa-location-dot"></i> ${data[i].region}•
                     ${data[i].subregion} </span
                    >
                  </div>
                </div>
              
                <div class="dashboard-local-time">
                  <div class="local-time-display">
                    <i class="fa-solid fa-clock"></i>
                    <span class="local-time-value" id="country-local-time"
                      >08:30:45 AM</span
                    >
                    <span class="local-time-zone">${data[i].timezones[i]} </span>
                  </div>
                </div>

                <div class="dashboard-country-grid">
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-building-columns"></i>
                    <span class="label">Capital</span>
                    <span class="value">${data[i].capital[i]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-users"></i>
                    <span class="label">Population</span>
                    <span class="value">${data[i].population}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-ruler-combined"></i>
                    <span class="label">Area</span>
                    <span class="value">${data[i].area}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-globe"></i>
                    <span class="label">Continent</span>
                    <span class="value">${data[i].continents[i]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-phone"></i>
                    <span class="label">Calling Code</span>
                    <span class="value">${data[i].idd.root}${data[i].idd.suffixes[0]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-car"></i>
                    <span class="label">Driving Side</span>
                    <span class="value">${data[i].car.side}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-calendar-week"></i>
                    <span class="label">Week Starts</span>
                    <span class="value">${data[i].startOfWeek}</span>
                  </div>
                </div>

                <div class="dashboard-country-extras">
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                    <div class="extra-tags">
                      <span class="extra-tag">${info.name}(${code}${info.symbol} )</span>
                    </div>
                  </div>
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-language"></i> Languages</h4>
                    <div class="extra-tags">
                      <span class="extra-tag">${langValue}</span>
                    </div>
                  </div>}
                  <div class="dashboard-country-extra">
                    <h4>
                      <i class="fa-solid fa-map-location-dot"></i> Neighbors
                    </h4>
                    <div class="extra-tags">
                    
                     ${Neighbors}
                     
                    </div>
                  </div>
                </div>

                <div class="dashboard-country-actions">
                  <a
                    href="${data[i].maps.googleMaps}"
                    target="_blank"
                    class="btn-map-link"
                  >
                    <i class="fa-solid fa-map"></i> View on Google Maps
                  </a>
                </div>
              </div>
`;
  }
  document.getElementById("dashboard-country-info-section").innerHTML =
    cartona_of_country_info;
}

document
  .getElementById("global-search-btn")
  .addEventListener("click", function () {
    let selectedCountry = document.getElementById("global-country").value;
    let selectedCity = document.getElementById("global-city").value;
    let selectedYear = document.getElementById("global-year").value;
    let selected_year = document.getElementById("global-year").value;
    getcard_undercountry(selectedCountry);
    get_CountryInformation(selectedCountry);
    get_Holidays(selectedCountry, selectedYear);
    get_Events(selectedCountry, selectedCity);
    get_Weather(selectedCountry, selectedCity);
    get_LongWeekend(selectedCountry, selectedYear);
    get_currencies();
    get_sunrise(selectedCountry, selectedCity);

    // console.log(selectedCountry, selectedCity, selectedYear);
  });

async function get_Holidays(countryCode, selectedYear) {
  let res = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${selectedYear}/${countryCode}`,
  );
  let data = await res.json();

  let cartona_of_holidays = "";
  for (let i = 0; i < data.length; i++) {
    /**  خدي بالك يا سماااااا مكنتيش تعرفيهااا */
    let parts = data[i].date.split("-");
    let year = parts[0];
    let month = parts[1];
    let day = parts[2];
    /**علشان اجيب اسم اليوم بتاع الاسبوع  */
    let date = new Date(year, month - 1, day);

    let weekDayNumber = date.getDay();
    let days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    let weekDayName = days[weekDayNumber];

    cartona_of_holidays += `
     
              <!-- Static Egypt 2026 Holidays -->
              <div class="holiday-card">
                <div class="holiday-card-header">
                  <div class="holiday-date-box">
                    <span class="day">${day}</span><span class="month">${month}</span>
                  </div>
                  <button class="holiday-action-btn" data-index="${i}">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>${data[i].name}</h3>
                <p class="holiday-name">${data[i].localName}</p>
                <div class="holiday-card-footer">
                  <span class="holiday-day-badge"
                    ><i class="fa-regular fa-calendar"></i> ${weekDayName}</span
                  >
                  <span class="holiday-type-badge">Public</span>
                </div>
              </div>

    `;
  }
  document.getElementById("holidays-content").innerHTML = cartona_of_holidays;

  let buttons = document.querySelectorAll(".holiday-action-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      saveHoliday(data[index]);
    });
  });
}

async function get_Events(countryCode, selectedCity) {
  let res = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${selectedCity}&countryCode=${countryCode}&size=20`,
  );
  let data = await res.json();
  let eventsData = []; // مصفوفة لتخزين بيانات الأحداث
  eventsData = data._embedded.events;

  let cartona_of_Events = " ";

  for (let i = 0; i < data._embedded.events.length; i++) {
    cartona_of_Events += `
       <div class="event-card">
                <div class="event-card-image">
                  <img
                    src="${data._embedded.events[i].images[5].url}"
                    alt="Jazz Night"
                  />
                  <span class="event-card-category">${data._embedded.events[i].classifications[0].segment.name}</span>
                  <button class="event-card-save" data-index="${i}">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <div class="event-card-body">
                  <h3>${data._embedded.events[i].name}</h3>
                  <div class="event-card-info">
                    <div>
                      <i class="fa-regular fa-calendar"></i>${data._embedded.events[i].dates.start.localDate}:${data._embedded.events[i].dates.start.localTime}
                    </div>
                    <div>
                      <i class="fa-solid fa-location-dot"></i>${data._embedded.events[i]._embedded.venues[0].name}
                    </div>
                  </div>
                  <div class="event-card-footer">
                    <button class="btn-event">
                      <i class="fa-regular fa-heart"></i> Save
                    </button>
                    <a href="#" class="btn-buy-ticket"
                      ><i class="fa-solid fa-ticket"></i> Buy Tickets</a
                    >
                  </div>
                </div>
              </div>`;
  }
  document.getElementById("events-content").innerHTML = cartona_of_Events;
  let buttons = document.querySelectorAll(".event-card-save");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      saveEvent(eventsData[index]);
    });
  });
}

async function get_Weather(countryCode, selectedCity) {
  let le = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
  let data_of_le = await le.json();
  const lat = data_of_le[0].capitalInfo.latlng[0];
  const lng = data_of_le[0].capitalInfo.latlng[1];

  let res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`,
  );
  let data = await res.json();

  let Hourly_Forecast = "";
  for (let i = 0; i < data.daily.time.length; i++) {
    Hourly_Forecast += `
       <div class="forecast-temps">
                      <span class="temp-max">${data.daily.temperature_2m_max[i]}°</span
                      ><span class="temp-min">${data.daily.temperature_2m_min[i]}°</span>
                    </div>
                    <div class="forecast-precip"></div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label"></span
                      ><span class="day-date">${data.daily.time[i]}</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>;`;
  }

  let cartona_of_Weather = " ";
  for (let i = 0; i < data.length; i++) {
    cartona_of_Weather += `

      <div class="weather-hero-card weather-sunny">
                <div class="weather-location">
                  <i class="fa-solid fa-location-dot"></i>
                  <span>${selectedCity}</span>
                  <span class="weather-time"></span>
                </div>
                <div class="weather-hero-main">
                  <div class="weather-hero-left">
                    <div class="weather-hero-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="weather-hero-temp">
                      <span class="temp-value">${data.current.temperature_2m}°</span>
                      <span class="temp-unit">°C</span>
                    </div>
                  </div>
                  <div class="weather-hero-right">
                    <div class="weather-condition">Clear sky</div>
                    <div class="weather-feels">Feels like 21°C</div>
                    <div class="weather-high-low">
                      <span class="high"
                        ><i class="fa-solid fa-arrow-up"></i> 25°</span
                      >
                      <span class="low"
                        ><i class="fa-solid fa-arrow-down"></i> 12°</span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Weather Details Grid -->
              <div class="weather-details-grid">
                <div class="weather-detail-card">
                  <div class="detail-icon humidity">
                    <i class="fa-solid fa-droplet"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Humidity</span>
                    <span class="detail-value">${data.current.relative_humidity_2m}%</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon wind">
                    <i class="fa-solid fa-wind"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Wind</span>
                    <span class="detail-value">${data.current.wind_speed_10m} km/h</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon uv">
                    <i class="fa-solid fa-sun"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">UV Index</span>
                    <span class="detail-value">${data.current.weather_code}}</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon precip">
                    <i class="fa-solid fa-cloud-rain"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Precipitation</span>
                    <span class="detail-value">${data.current.precipitation_probability_1h || 0}%</span>
                  </div>
                </div>
              </div>

            

              <!-- 7-Day Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title">
                  <i class="fa-solid fa-calendar-week"></i> 7-Day Forecast
                </h3>
                <div class="forecast-list">
                  <div class="forecast-day today">
                    <div class="forecast-day-name">
                      <span class="day-label">Today</span
                      ><span class="day-date">25 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                 ${Hourly_Forecast}
                    
                </div>
              </div>
    `;
  }
  document.getElementById("forcast_day").innerHTML = cartona_of_Weather;
}
async function get_sunrise(countryCode, selectedCity) {
  let le = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
  let data_of_le = await le.json();
  const lat = data_of_le[0].capitalInfo.latlng[0];
  const lng = data_of_le[0].capitalInfo.latlng[1];

  let res = await fetch(
    `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=today`,
  );
  let data = await res.json();
  let result = data.results;
  let cartona_of_sunrise = "";

  cartona_of_sunrise += `
    <div class="sun-main-card">
                <div class="sun-main-header">
                  <div class="sun-location">
                    <h2><i class="fa-solid fa-location-dot"></i> ${selectedCity}</h2>
                    <p>Sun times for your selected location</p>
                  </div>
                  <div class="sun-date-display">
                    <div class="date">${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
                    <div class="day">${new Date().toLocaleDateString("en-US", { weekday: "long" })}</div>
                  </div>
                </div>

     <div class="sun-times-grid">
                  <div class="sun-time-card dawn">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dawn</div>
                    <div class="time">${result.civil_twilight_begin} Am</div>
                    <div class="sub-label">Civil Twilight</div>
                  </div>
                  <div class="sun-time-card sunrise">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunrise</div>
                    <div class="time">${result.sunrise} AM</div>
                    <div class="sub-label">Golden Hour Start</div>
                  </div>
                  <div class="sun-time-card noon">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Solar Noon</div>
                    <div class="time">${result.solar_noon}</div>
                    <div class="sub-label">Sun at Highest</div>
                  </div>
                  <div class="sun-time-card sunset">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunset</div>
                    <div class="time">${result.sunset} PM</div>
                    <div class="sub-label">Golden Hour End</div>
                  </div>
                  <div class="sun-time-card dusk">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dusk</div>
                    <div class="time">${result.civil_twilight_end} PM</div>
                    <div class="sub-label">Civil Twilight</div>
                  </div>
                  <div class="sun-time-card daylight">
                    <div class="icon">
                      <i class="fa-solid fa-hourglass-half"></i>
                    </div>
                    <div class="label">Day Length</div>
                    <div class="time">${result.day_length}</div>
                    <div class="sub-label">Total Daylight</div>
                  </div>
                </div>
                 <div class="day-length-card">
                <h3>
                  <i class="fa-solid fa-chart-pie"></i> Daylight Distribution
                </h3>
                <div class="day-progress">
                  <div class="day-progress-bar">
                    <div class="day-progress-fill" style="width: ${((result.day_length.split(":")[0] / 24) * 100).toFixed(1)}%"></div>
                  </div>
                </div>
                <div class="day-length-stats">
                  <div class="day-stat">
                    <div class="value">${result.day_length}</div>
                    <div class="label">Daylight</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${((result.day_length.split(":")[0] / 24) * 100).toFixed(1)}%</div>
                    <div class="label">of 24 Hours</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${result.day_length.split(":")[0] > 12 ? `${24 - result.day_length.split(":")[0]}h ${result.day_length.split(":")[1]}m` : `${result.day_length.split(":")[0]}h ${result.day_length.split(":")[1]}m`}</div>
                    <div class="label">Darkness</div>
                  </div>
                </div>
              </div>
                
                `;

  document.getElementById("sun-times-content").innerHTML = cartona_of_sunrise;
}

async function get_LongWeekend(countryCode, selectedYear) {
  let res = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${selectedYear}/${countryCode}`,
  );
  let data = await res.json();

  let cartona_of_longWeekends = "";
  for (let i = 0; i < data.length; i++) {
    /**  خدي بالك يا سماااااا مكنتيش تعرفيهااا */
    let start = splitDate(data[i].startDate);
    let End = splitDate(data[i].endDate);
    /**علشان اجيب اسم اليوم بتاع الاسبوع  */
    let date = new Date(start.year, start.month - 1, start.day);

    let weekDayNumber = date.getDay();
    let days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    let weekDayName = days[weekDayNumber];

    cartona_of_longWeekends += `
     
           <div class="lw-card">
                <div class="lw-card-header">
                  <span class="lw-badge"
                    ><i class="fa-solid fa-calendar-days"></i> ${data[i].dayCount}Days</span
                  >
                  <button class="holiday-action-btn"  data-index="${i}">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>Long Weekend #1</h3>
                <div class="lw-dates">
                  <i class="fa-regular fa-calendar"></i> ${start.month} ${start.day} -${End.month} ${End.day} , ${selectedYear}
                </div>
                <div class="lw-info-box success">
                  <i class="fa-solid fa-check-circle"></i> No extra days off
                  needed!
                </div>
                <div class="lw-days-visual">
                  <div class="lw-day">
                    <span class="name">${weekDayName}</span><span class="num">${start.day}</span>
                  </div>
                  <div class="lw-day weekend">
                    <span class="name">${weekDayName}</span><span class="num">${start.day++}</span>
                  </div>
                  <div class="lw-day weekend">
                    <span class="name">${weekDayName}</span><span class="num">${start.day++}</span>
                  </div>
                  <div class="lw-day weekend">
                    <span class="name">${weekDayName}</span><span class="num">${start.day++}</span>
                  </div>
                </div>
              </div>


    `;
  }
  document.getElementById("lw-content").innerHTML = cartona_of_longWeekends;

  let Buttons = document.querySelectorAll(".holiday-action-btn");
  Buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      savelongweekend(data[index]);
    });
  });
}

async function get_currencies() {
  let res = await fetch(`https://open.er-api.com/v6/latest/USD`);
  let data = await res.json();

  /*مش العنصر نفسه string *خدي بالك يا سما لما كنتي عامله كدا انتي كدا بترجعي  */
  // let from = (document.getElementById("currency-from").innerHTML = " ");
  let from = document.getElementById("currency-from");
  let to = document.getElementById("currency-to");
  let input_amount = document.getElementById("currency-amount");

  from.innerHTML = " ";
  to.innerHTML = " ";

  Object.keys(data.rates).forEach((currency) => {
    from.innerHTML += `<option value="${currency}">${currency}</option>`;
    to.innerHTML += `<option value="${currency}">${currency}</option>`;
  });

  let Button_convert = document.getElementById("convert-btn");
  Button_convert.addEventListener("click", function () {
    let selected_c_from = from.value;
    let selected_c_to = to.value;
    let amount = input_amount.value;

    let result =
      amount * (data.rates[selected_c_to] / data.rates[selected_c_from]);
    let conversion_display = document.getElementById("currency-result");
    conversion_display.innerHTML = " ";
    conversion_display.innerHTML += `
      <div class="conversion-display">
                  <div class="conversion-from">
                    <span class="amount">${amount}</span>
                    <span class="currency-code">${selected_c_from}</span>
                  </div>
                  <div class="conversion-equals">
                    <i class="fa-solid fa-equals"></i>
                  </div>
                  <div class="conversion-to">
                    <span class="amount">${result.toFixed(2)}</span>
                    <span class="currency-code">${selected_c_to}</span>
                  </div>
                </div>
                <div class="exchange-rate-info">
                  <p>1 ${selected_c_from} = ${(data.rates[selected_c_to] / data.rates[selected_c_from]).toFixed(2)} ${selected_c_to}</p>
                  <small>Last updated: January 25, 2026</small>
                </div>
              </div>
      
      `;
  });
}

function saveEvent(eventObj) {
  let Event_exists = [];

  if (localStorage.getItem("plans") !== null) {
    Event_exists = JSON.parse(localStorage.getItem("plans"));
  }
  let newEvent = {
    id: eventObj.id,
    name: eventObj.name,
    date: eventObj.dates.start.localDate,
    time: eventObj.dates.start.localTime,
    place: eventObj._embedded.venues[0].name,
    type: "event",
  };

  Event_exists.push(newEvent);
  localStorage.setItem("plans", JSON.stringify(Event_exists));
  updateCounts();
}
function saveHoliday(HolidayObj) {
  let Holiday_exists = [];

  if (localStorage.getItem("plans") !== null) {
    Holiday_exists = JSON.parse(localStorage.getItem("plans"));
  }
  let newHoliday = {
    id: HolidayObj.date, // مفيش id في الهوليديز ف هستخدم التاريخ ك id
    name: HolidayObj.name,
    date: HolidayObj.date,
    place: HolidayObj.localName,
    type: "holiday",
  };

  Holiday_exists.push(newHoliday);
  localStorage.setItem("plans", JSON.stringify(Holiday_exists));
  updateCounts();
}
function savelongweekend(weekendObj) {
  let LongWeekend_exists = [];

  if (localStorage.getItem("plans") !== null) {
    LongWeekend_exists = JSON.parse(localStorage.getItem("plans"));
  }
  let newWeekend = {
    name: weekendObj.dayCount + " Days Long Weekend",
    date: weekendObj.startDate + " to " + weekendObj.endDate,
    place: weekendObj.needBridgeDay
      ? "Needs Bridge Day"
      : "No Bridge Day Needed",
    id: weekendObj.startDate + "-" + weekendObj.endDate, // مفيش id في ال long weekend ف هستخدم التاريخ ك id
    type: "longweekend",
  };

  LongWeekend_exists.push(newWeekend);
  localStorage.setItem("plans", JSON.stringify(LongWeekend_exists));
  updateCounts();
}

let plans = [];
function showPlans(filter_type) {
  plans = JSON.parse(localStorage.getItem("plans")) || [];

  let cartona = "";
  for (let i = 0; i < plans.length; i++) {
    if (filter_type === "all" || plans[i].type === filter_type) {
      cartona += `
    <div class="card event-card border-0 shadow-sm mx-auto" style="max-width: 500px; padding: 1rem;">
  <div class="card-body ">
    <span class="badge rounded-3 px-4 py-2 mb-4" style="background-color: #9b59b6; font-size: 1rem;">
     ${plans[i].type.toUpperCase()}
    </span>

    <h2 class="card-title fw-bold mb-3" style="color: #2c3e50;">
     ${plans[i].name}
    </h2>

    <div class="d-flex align-items-center mb-2 text-muted">
      <i class="bi bi-calendar4 mr-2
       me-2"></i>
      <span class="fs-5">${plans[i].date}</span>
    </div>

    <div class="d-flex align-items-center mb-4 text-muted">
      <i class="bi bi-geo-alt-fill me-2"></i>
      <span class="fs-5">${plans[i].place}</span>
    </div>

    <button class="btn btn-remove w-100 py-3 d-flex align-items-center justify-content-center" data-id="${plans[i].id}">
      <i class="bi bi-trash-fill me-2 text-danger"></i>
      <span class="text-secondary fw-bold">Remove</span>
    </button>
  </div>
</div>
     
     
    `;
    }
    updateCounts();
  }

  document.getElementById("plans-content").innerHTML = cartona;
  addRemoveEvents();
}

let filterButtons = document.querySelectorAll(".plan-filter");
let type = "all";
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // active
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    // filter
    type = this.dataset.filter;
    showPlans(type);
  });
});

function Removeplan(id) {
  /** بتاعه هو هوid  خدي بالك يا سما  هو هنا بيفلتر بيخلي كل البلانز تفضل ماعدا ال  */
  plans = plans.filter((plan) => plan.id !== id);
  localStorage.setItem("plans", JSON.stringify(plans));
  showPlans(type);
}
function addRemoveEvents() {
  let RemoveButtons = document.querySelectorAll(".btn-remove");
  RemoveButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      let id = this.dataset.id;
      Removeplan(id);
    });
  });
}

function updateCounts() {
  let plans = JSON.parse(localStorage.getItem("plans")) || [];

  let allCount = plans.length;

  let eventCount = 0;
  let holidayCount = 0;
  let longweekendCount = 0;

  for (let i = 0; i < plans.length; i++) {
    if (plans[i].type === "event") eventCount++;
    if (plans[i].type === "holiday") holidayCount++;
    if (plans[i].type === "longweekend") longweekendCount++;
  }

  document.getElementById("filter-all-count").innerText = allCount;
  document.getElementById("filter-event-count").innerText = eventCount;
  document.getElementById("filter-holiday-count").innerText = holidayCount;
  document.getElementById("filter-lw-count").innerText = longweekendCount;
}
