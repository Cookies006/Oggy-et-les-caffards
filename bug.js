"use strict";
(function () {
  window.addEventListener("load", init);

  function init() {
    let bugs = qsa("#bug-container img");
    for (let i = 0; i < bugs.length; i++) {
      bugs[i].addEventListener("click", whackBug);
    }
  }

  function whackBug(event) {
    if (!event.target.classList.contains("whacked")) {
      event.target.classList.add("whacked");
      event.target.src = "bug-whacked.png";
      let compteur = id("score");
      let score = parseInt(compteur.textContent);
      score++;
      /*Le score incrémente si les cafards sont tués */
      compteur.textContent = score;
      if (score === qsa("#bug-container img").length) {
        qs("#game p").textContent = "Félicitations!! Oggy a éliminé tout les cafards";
      }
    }
  }

  function id(name) {
    return document.getElementById(name);
  }

  function qs(selector) {
    return document.querySelector(selector);
  }

  function qsa(query) {
    return document.querySelectorAll(query);
  }
})();
