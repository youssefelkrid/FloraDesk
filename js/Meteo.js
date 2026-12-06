const tableCodesMeteo = {
    0: ["Clear Sky", "sun.png"],
    1: ["Mainly Clear", "sun.png"],
    2: ["Partly Cloudy", "cloudy.png"],
    3: ["Overcast", "overcast.png"],
    45: ["Fog", "fog.png"],
    48: ["Depositing Rime Fog", "fog.png"],
    51: ["Light Drizzle", "rain.png"],
    53: ["Moderate Drizzle", "rain.png"],
    55: ["Dense Drizzle", "rain.png"],
    56: ["Light Freezing Drizzle", "rain.png"],
    57: ["Dense Freezing Drizzle", "rain.png"],
    61: ["Slight Rain", "rain.png"],
    63: ["Moderate Rain", "rain.png"],
    65: ["Heavy Rain", "rain.png"],
    66: ["Light Freezing Rain", "rain.png"],
    67: ["Dense Freezing Rain", "rain.png"],
    71: ["Light Snow", "snow.png"],
    73: ["Moderate Snow", "snow.png"],
    75: ["Heavy Snow", "snow.png"],
    77: ["Snow Grains", "snow.png"],
    80: ["Slight Rain Showers", "rain.png"],
    81: ["Moderate Rain Showers", "rain.png"],
    82: ["Violent Rain Showers", "rain.png"],
    85: ["Slight Snow Showers", "snow.png"],
    86: ["Heavy Snow Showers", "snow.png"],
    95: ["Thunderstorm", "thunderstorm.png"],
    96: ["Thunderstorm With Slight Hail", "thunderstorm.png"],
    99: ["Thunderstorm With Heavy Hail", "thunderstorm.png"]
};

const champVille = document.getElementById("champ-ville");
const boutonRecherche = document.getElementById("bouton-recherche");
boutonRecherche.addEventListener("click", obtenirMeteo);

export async function obtenirMeteo() {
    const ville = champVille.value.trim(); //input


    // API de géocodage (Ville → Latitude & Longitude)
    const urlGeocodage = `https://geocoding-api.open-meteo.com/v1/search?name=${ville}`;
    const reponseGeo = await fetch(urlGeocodage);
    const donneesGeo = await reponseGeo.json();
    console.log(donneesGeo);

    const latitude = donneesGeo.results[0].latitude;
    const longitude = donneesGeo.results[0].longitude;
    const pays = donneesGeo.results[0].country;

    // API météo
    const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const reponseMeteo = await fetch(urlMeteo);
    const donneesMeteo = await reponseMeteo.json();
    console.log(donneesMeteo);

    const temperature = donneesMeteo.current_weather.temperature;
    const vitesseVent = donneesMeteo.current_weather.windspeed;
    const codeMeteo = donneesMeteo.current_weather.weathercode; 
    const [conditionMeteo, imageMeteo] = tableCodesMeteo[codeMeteo];

    if (pays && ville != pays) {
        document.getElementById("ville").innerText = `${ville}, ${pays}`;
    }
    else {
        document.getElementById("ville").innerText = `${ville}`;
    }
    document.getElementById("image-meteo").src = `img/${imageMeteo}`;
    document.getElementById("temperature").innerText = temperature;
    document.getElementById("condition-meteo").innerText = conditionMeteo;
    document.getElementById("vitesse-vent").innerText = vitesseVent;
}
