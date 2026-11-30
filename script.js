(function () {
  const vorm = document.getElementById("otsingu-vorm");
  const valik = document.getElementById("otsingumootor");
  const sisend = document.getElementById("otsingu-sisend");
  const salvestusVoti = "valitudOtsingumootor";

  if (!vorm || !valik || !sisend) {
    return;
  }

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

  function uuendaMootor() {
    const valitud = mootorid[valik.value] || mootorid.privacywall;
    vorm.action = valitud.url;
    sisend.name = valitud.parameeter;
  }

  const salvestatudMootor = localStorage.getItem(salvestusVoti);
  if (salvestatudMootor && mootorid[salvestatudMootor]) {
    valik.value = salvestatudMootor;
  }

  valik.addEventListener("change", function () {
    localStorage.setItem(salvestusVoti, valik.value);
    uuendaMootor();
  });

  vorm.addEventListener("submit", function (event) {
    if (!sisend.value.trim()) {
      event.preventDefault();
      sisend.focus();
    }
  });

  uuendaMootor();
})();
