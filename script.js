const apiKey = "59662cf5761fb9984332c06d39ae6498"; // Korvaa käytössäsi olevalla avaimella.
const weatherdata = $("#weatherdata"); // Etsitään HTML-elementti jQueryn avulla.

// Funktio saa kaupungin nimen 
// Samaa funktiota voidaan käyttää kaupungin valintaan ja hakuun
function getWeather(selectedCity) {
    weatherdata.text("Haetaan säätietoja...");

  // Lähetetään AJAX-pyyntö palvelimelle jQuery-kirjaston avulla
  $.ajax({
    // API:n URL-osoite, johon pyyntö lähetetään.
    // q - valittu kaupunki
    url: `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&units=metric&mode=xml&appid=${apiKey}`,
    // GET-metodilla haetaan tiedot palvelimelta
    method: "GET",
    // jQuery käsittelee vastauksen XML-muodossa
    dataType: "xml",
    // Jos pyyntö onnistuu, suoritetaan success-funktio.
    success: function (xml) {
      // Haetaan lämpötila
      const temperature = $(xml).find("temperature").attr("value");
      // Haetaan ilmankosteus
      const humidity = $(xml).find("humidity").attr("value");
      // Haetaan pilvisyys
      const clouds = $(xml).find("clouds").attr("value");
      // Haetaan ikonin tunnus
      const weatherIcon = $(xml).find("weather").attr("icon");
      $("#weatherIcon").attr("src", `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`);
      // Sääkuvake tulee näkyviin.
      $("#weatherIcon").removeClass("d-none");
      // Näytetään säätiedot.
      $("#temperature").text(`${temperature} °C`);
      $("#humidity").text(`${humidity} %`);
      $("#clouds").text(`${clouds} %`);
      weatherdata.text(selectedCity);
    },
    // Jos pyyntö epäonnistuu, suoritetaan error-funktio.
        error: function () {
      weatherdata.text("Säätietojen haku epäonnistui: ");
    },
  });
}

// Kun käyttäjä painaa painiketta, haetaan valitun kaupungin säätiedot
$("#fetchWeather").on("click", function () {
    getWeather($("#city").val());
});

const citySelect = $("#city");
citySelect.on("change", function () {
  const selectedCity = citySelect.val();
  console.log(selectedCity);
});

// Käyttäjä voi myös kirjoittaa kaupungin nimen hakukenttään
$("#search").on("click", function () {
    const searchedCity = $("#citysearch").val().trim();

    if (searchedCity === "") {
        weatherdata.text("Kirjoita kaupungin nimi.");
        return;
    }

    // Haetaan käyttäjän kirjoittaman kaupungin säätiedot
    getWeather(searchedCity);
});