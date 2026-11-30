/*
Otsingumootori vahetamine, eelistuse salvestamine localStorage'isse ning tühja otsingu saatmise takistamine.
Autor: Oskar Soosaar
Viited ja abimaterjalid:
- MDN Web Docs (localStorage, submit, change): https://developer.mozilla.org/
- Otsingumootori valiku salvestamise ja koodi korrastamise juures kasutatud tehisintellekti abi.
 */

(function () {
  // Leiame HTML-ist otsinguvormi, rippmenüü ja otsingukasti elemendid
  const vorm = document.getElementById("otsingu-vorm");
  const valik = document.getElementById("otsingumootor");
  const sisend = document.getElementById("otsingu-sisend");

  // Võti, millega hoiame valitud otsingumootorit brauseri localStorage'is
  const salvestusVoti = "valitudOtsingumootor";

  // Kui mõni vajalik element lehelt puudub, lõpetame skripti täitmise
  if (!vorm || !valik || !sisend) {
    return;
  }

  // Otsingumootorite aadressid ja otsinguparameetri nimed
  const mootorid = {
    privacywall: {
      url: "https://www.privacywall.org/search/secure/",
      parameeter: "q"
    },
    google: {
      url: "https://www.google.com/search",
      parameeter: "q"
    },
    duckduckgo: {
      url: "https://duckduckgo.com/",
      parameeter: "q"
    },
    ecosia: {
      url: "https://www.ecosia.org/search",
      parameeter: "q"
    }
  };

  // Uuendab vormi siht-URL-i ja sisendvälja nime vastavalt valitud mootorile
  function uuendaMootor() {
    const valitud = mootorid[valik.value] || mootorid.privacywall;
    vorm.action = valitud.url;
    sisend.name = valitud.parameeter;
  }

  // Taastame varem salvestatud otsingumootori, kui see on olemas
  const salvestatudMootor = localStorage.getItem(salvestusVoti);
  if (salvestatudMootor && mootorid[salvestatudMootor]) {
    valik.value = salvestatudMootor;
  }

  // Salvestame valiku ja uuendame vormi, kui kasutaja otsingumootorit muudab
  valik.addEventListener("change", function () {
    localStorage.setItem(salvestusVoti, valik.value);
    uuendaMootor();
  });

  // Ei lase tühja otsingut saata ja viib kursori tagasi sisestuskasti
  vorm.addEventListener("submit", function (event) {
    if (!sisend.value.trim()) {
      event.preventDefault();
      sisend.focus();
    }
  });

  // Määrame algse otsingumootori seaded kohe lehe laadimisel
  uuendaMootor();
})();
