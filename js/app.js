const bouton = document.getElementById("bouton");
bouton.addEventListener("click", (event) => {
  event.preventDefault();
  countries();
});

async function countries() {
    const chargement = document.querySelector(".chargement");
    chargement.style.display = "block";

  try {
    const name = document.getElementById("userInput").value.trim();
    const url = `https://countries.dev/name/${encodeURIComponent(name)}`;


    const response = await fetch(url);
    if(!response.ok){
      throw new Error("Aucun résultat trouvé pour cette recherche. Veuillez vérifier l'orthographe.");
    }

    const data = await response.json();
    const flagData = data[0].flags.svg;
    const nameData = (data[0].name);
    const regionData = (data[0].region);
    const capitalData = (data[0].capital);
    const areaData = (data[0].area);
    const populationData = (data[0].population);
    const demonymData = (data[0].demonym);
    const currencyData = (data[0].currencies[0].name);
    const languagesData = data[0].languages
      .map(language => language.name)
      .join(", ");



    const countryFlag = document.getElementById("countryFlag");
    countryFlag.src = flagData;
    countryFlag.style.display = "block";

    const countryInfos = document.querySelector('.countryInfos');
    countryInfos.style.display = "block";

    const region = document.getElementById("region");
    const countryName = document.getElementById("countryName");
    const capital = document.getElementById("capital");
    const area = document.getElementById("area");
    const population = document.getElementById("population");
    const demonym = document.getElementById("demonym");
    const currency = document.getElementById("currencies");
    const languages = document.getElementById("languages");

    region.textContent = regionData;
    countryName.textContent = nameData;
    capital.textContent = capitalData;
    area.textContent = areaData.toLocaleString("fr-FR");
    population.textContent = populationData.toLocaleString("fr-FR");
    demonym.textContent = demonymData;
    currency.textContent = currencyData;
    languages.textContent = languagesData;

  } catch (error) {
    if (error instanceof TypeError){
      alert("Connexion impossible. Veuillez vérifier votre accès à internet.")
    } else{
      alert(error);
    }
  }finally{
    chargement.style.display = "none";
  }
}