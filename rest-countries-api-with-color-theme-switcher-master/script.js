const searchInput = document.querySelector(".search");
const countrycontainer = document.createElement("div");
countrycontainer.classList.add("countriesContainer");
const main = document.querySelector("main");
const Allcountryurl =
    "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region";
const filterBy = document.querySelector("#filter");
const themeBtn = document.querySelector(".darkLightBtn");

let allCountriesData;

searchInput.addEventListener("input", (e) => {
    let filtercountries = allCountriesData.filter((country) => {
        return country.name.common
            .toLowerCase()
            .includes(e.target.value.toLowerCase());
    });
    displayCard(filtercountries);
});

console.log(filterBy);
filterBy.addEventListener("change", (e) => {
    const region = filterBy.value;
    console.log(region);
    const url = region
        ? `https://restcountries.com/v3.1/region/${encodeURIComponent(region)}?fields=name,capital,flags,region,population`
        : `https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population`;
    console.log(url);
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            displayCard(data);
        });
});

function displayCard(countries) {
    countrycontainer.innerHTML = "";
    countries.forEach((country) => {
        const countrycard = document.createElement("div");
        countrycard.classList.add("country-card");
        const linkcountry = document.createElement("a");
        linkcountry.href = `countrypage.html?name=${country.name.official}`;
        linkcountry.innerHTML = `

                            <img src=${country.flags.svg} alt="">
                        
                        <div>
                            <h3>${country.name.common}</h3>
                            <p><b>population: </b> ${country?.population.toLocaleString(
                                "en-IN",
                            )}</p>
                            <p><b>region: </b> ${country.region}</p>
                            <p><b>capital: </b>${country.capital}</p>
                        </div>
            `;
        countrycard.appendChild(linkcountry);
        countrycontainer.appendChild(countrycard);
    });
}

fetch(Allcountryurl)
    .then((res) => res.json())
    .then((allcountries) => {
        allCountriesData = allcountries;
        console.log(allCountriesData);
        displayCard(allcountries);
    });

main.appendChild(countrycontainer);
let darkmodeholder=JSON.parse(localStorage.getItem("darkmodeholder")) || {"darkmode":false};
themeBtn.addEventListener("click", (e) => {
    console.log(themeBtn.innerHTML)
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkmodeholder.darkmode=true;
        themeBtn.innerHTML = `
            <p><i class="fa-solid fa-sun"></i>&nbsp;&nbsp Light Mode</p>
        `;
    } else {
        darkmodeholder.darkmode=false
        themeBtn.innerHTML = `
            <p><i class="fa-regular fa-moon"></i>&nbsp;&nbsp Dark Mode</p>
        `;
    }
    localStorage.setItem("darkmodeholder",JSON.stringify(darkmodeholder))
});

if (darkmodeholder.darkmode){
    document.body.classList.add("dark");
    themeBtn.innerHTML = `
    <p><i class="fa-solid fa-sun"></i>&nbsp;&nbsp Light Mode</p>
    `;
    
}
else{
    document.body.classList.remove("dark");
    
    themeBtn.innerHTML = `
<p><i class="fa-regular fa-moon"></i>&nbsp;&nbsp Dark Mode</p>
    `;
}
