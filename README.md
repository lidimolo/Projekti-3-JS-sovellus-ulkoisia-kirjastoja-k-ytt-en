# Projekti-3-JS-sovellus-ulkoisia-kirjastoja-k-ytt-en
# Sääpalvelu

**Tekijä:** Lidiia Molodtsova

## Projektisuunnitelma

### Projektin idea

Päätin tehdä projektin 3 työpajan 8 pohjalta. Sovellus näyttää eri kaupunkien säätiedot. Se on tarkoitettu kaikille, jotka haluavat tarkistaa sään nopeasti.

### Suunnitellut toiminnot

- Kaupungin valitseminen listalta.
- Kaupungin hakeminen hakukentän avulla.
- Lämpötilan, ilmankosteuden ja pilvisyyden näyttäminen.
- Sääikonin ja virheilmoitusten näyttäminen.

### Rautalankamalli / luonnos

![Rautalankamalli](img.jpg)

## Verkkolinkit

- **Julkaistu sovellus:** [\[Sovelluksen linkki\]](https://lidimolo.github.io/Projekti-3-JS-sovellus-ulkoisia-kirjastoja-k-ytt-en/)
- **GitHub-repositorio:** [\[Repositorion linkki \]](https://github.com/lidimolo/Projekti-3-JS-sovellus-ulkoisia-kirjastoja-k-ytt-en)
- **Projektin videoesittely:** [[Videon linkki](https://laureauas-my.sharepoint.com/:v:/g/personal/lim00039_laurea_fi/IQCUZDKHbNc-RbeFB5IweKOIARfqRSon8YQaLIeRqRmCvJw?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=FF0Ftu)]

## Tietoja sovelluksesta

Sääpalvelu on verkkosovellus, joka hakee säätietoja OpenWeatherMap API:sta. Käyttäjä voi valita kaupungin listalta tai kirjoittaa kaupungin nimen itse. Säätiedot näytetään erillisissä korteissa.

## Teknologiat

- HTML – sivun rakenne.
- JavaScript – sovelluksen toiminnallisuus ja hakukentän validointi.
- jQuery – DOM-elementtien käsittely, tapahtumien kuuntelu ja AJAX-pyynnöt.
- Bootstrap (CSS) – sivun ulkoasu, kortit, painikkeet ja asettelu.
- Bootstrap Icons – ilmankosteuden ja pilvisyyden ikonit.
- OpenWeatherMap API – säätietojen hakeminen.
- XML – API:sta saatujen tietojen muoto.

## Sovelluksen käyttö

1. Avaa sovellus.
2. Valitse kaupunki listalta ja paina Hae data -painiketta
3. Voit myös kirjoittaa kaupungin nimen hakukenttään ja painaa Hae-painiketta
4. Katso kaupungin säätiedot

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

Sovellus tarvitsee internetyhteyden ja toimivan API-avaimen.

## Kuvakaappaukset

![Kuvakaappaus sovelluksesta](screenshot.png)

## Tunnetut virheet / puutteet

Jos säätietojen haku epäonnistuu, edellisen kaupungin säätiedot jäävät näkyviin. Sovellus näyttää vain nykyisen sään, ei sääennustetta

## Työn jakautuminen

Tein projektin itsenäisesti.

## Oma arvio ja oppimisen reflektointi

- Onnistuin kehittämään vanhaa sääsovellusta ja parantamaan sen ulkoasua.
- Haastavinta oli muuttaa vanha JavaScript-koodi käyttämään jQueryä ja AJAXia.
- Jos minulla olisi enemmän aikaa, lisäisin sääennusteen
- Opin käyttämään jQueryä, käsittelemään XML-tietoja ja käyttämään Bootstrapin valmiita tyylejä.
- Haluaisin oppia lisää jQuerystä ja AJAXista.
- Oma arvio projektista: **7/10 pistettä**.

## Lähteet ja kiitokset

- [Työpaja 8 – oma aikaisempi projekti](https://github.com/lidimolo/laurea-webdevelopment-1/tree/main/workshop%208)
- [jQuery – dokumentaatio](https://api.jquery.com/)
- [jQuery – AJAX](https://api.jquery.com/jQuery.ajax/)
- [jQuery – kirjaston lataaminen](https://releases.jquery.com/)
- [Bootstrap – dokumentaatio](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [OpenWeatherMap – sääikonit](https://openweathermap.org/weather-conditions)

**Käytetty tekoälytyökalu: ChatGPT.**

Käytin ChatGPT:tä apuna jQueryn ja AJAXin oppimisessa, koodin virheiden korjaamisessa ja Bootstrapin käytössä.

## Lisenssi

[Lisää lisenssin tiedot, jos projektissa on LICENSE-tiedosto.]

