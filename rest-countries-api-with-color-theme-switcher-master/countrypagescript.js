const params = new URLSearchParams(location.search);
const countryname = params.get("name");
const countryimg = document.querySelector(".country-img");
const countryheading = document.querySelector(".country-heading");
const nativename = document.querySelector(".native-name");
const population = document.querySelector(".population");
const region = document.querySelector(".region");
const subregion = document.querySelector(".sub-region");
const capital = document.querySelector(".capital");
const topleveldomain = document.querySelector(".top-level-domain");
const currencies = document.querySelector(".currencies");
const languages = document.querySelector(".languages");
const bordercountry = document.querySelector(".border-country");
// const countryheading = document.querySelector(".country-heading");
fetch(
    `https://restcountries.com/v3.1/name/${encodeURIComponent(
        countryname
    )}?fullText=true`
)
    .then((res) => res.json())
    .then((data) => {
        [country] = data;
        countryimg.src = country?.flags?.svg;
        countryheading.innerHTML = country?.name?.common;
        nativename.innerHTML =Object.values(country?.name?.nativeName ?? {})[0]?.common ?? "";
        population.innerHTML = country?.population.toLocaleString("en-IN");;
        region.innerHTML = country?.region;
        subregion.innerHTML=country?.subregion || "";
        capital.innerHTML = country?.capital || "";
        topleveldomain.innerHTML = country?.tld ?? [0];
        currencies.innerHTML = Object.values(country?.currencies ?? {})[0].name;
        languages.innerHTML = Object.values(country?.languages ?? {}).join(
            ", "
        );
        country?.borders?.forEach((border) => {
            fetch(`https://restcountries.com/v3.1/alpha/${border}`)
                .then((res) => res.json())
                .then(([cont]) => {
                    console.log(cont)
                    console.log(cont.name)
                    const bordercont = document.createElement("a");
                    bordercont.href = `countrypage.html?name=${cont?.name?.official}`;
                    bordercont.innerText = cont?.name?.common;
                    bordercont.classList = "border-country-a";
                    bordercountry.appendChild(bordercont);
                });
        });
    });
