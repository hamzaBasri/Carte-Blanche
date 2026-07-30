(function () {
  "use strict";

  /* ===== Footer year ===== */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ===== Mobile nav toggle ===== */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ===== Active section highlighting ===== */
  var sectionLinks = Array.prototype.filter.call(
    document.querySelectorAll(".main-nav a[href^='#']"),
    function (link) { return document.querySelector(link.getAttribute("href")); }
  );

  function setActiveLink(id) {
    sectionLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
  }

  if (sectionLinks.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sectionLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      observer.observe(section);
    });

    sectionLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setActiveLink(link.getAttribute("href").slice(1));
      });
    });
  }

  /* ===== Scroll reveal animations ===== */
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      "section h2, .section-intro, .card, .gallery-pair, .testimonial, .contact-info, .contact-form-wrapper"
    );

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  /* ===== FR / EN translations ===== */
  var translations = {
    fr: {
      "nav.home": "Accueil",
      "nav.services": "Services",
      "nav.gallery": "Galerie",
      "nav.testimonials": "Témoignages",
      "nav.contact": "Contact",
      "hero.title": "Carrosserie Carte Blanche",
      "hero.tagline": "Réparation de carrosserie, peinture et débosselage sans peinture à Longueuil",
      "hero.callBtn": "Appelez maintenant",
      "hero.quoteBtn": "Demander une soumission",
      "services.title": "Nos services",
      "services.body.title": "Réparation de carrosserie",
      "services.body.text": "Remise en état complète après accident, ajustement des panneaux et réparations structurelles.",
      "services.paint.title": "Peinture",
      "services.paint.text": "Peinture professionnelle avec teinte exacte au véhicule, finition uniforme et durable.",
      "services.pdr.title": "Débosselage sans peinture",
      "services.pdr.text": "Retrait de bosses sans endommager la peinture d'origine — rapide et économique.",
      "gallery.title": "Avant / Après",
      "gallery.intro": "Un aperçu de nos réparations réalisées en atelier.",
      "gallery.caption1": "Réparation de pare-choc",
      "gallery.caption2": "Débosselage de portière",
      "gallery.caption3": "Peinture complète",
      "testimonials.title": "Témoignages",
      "testimonials.quote1": "« Très beau service, équipe professionnelle et équipement de qualité très élevée. Travail méticuleux avec attention aux détails, et qui priorise toujours l'intérêt du client. »",
      "testimonials.author1": "— Cris Panush",
      "testimonials.quote2": "« Service impeccable, service très professionnel. Je recommande. Merci ! »",
      "testimonials.author2": "— Patrice Eugene",
      "testimonials.quote3": "« Excellent service, une personne honnête et qui fait un travail impeccable. »",
      "testimonials.author3": "— Abderrahmane Haffaci",
      "testimonials.quote4": "« J'ai demandé à Vlad d'installer mon aileron Type R sur ma Honda Civic Sport Touring, ainsi que des feux arrière personnalisés. J'avais également des demandes supplémentaires qui nécessitaient quelques travaux électriques. Il a eu l'honnêteté de refuser ces travaux supplémentaires afin de ne pas risquer d'endommager quoi que ce soit qui ne relevait pas de sa compétence, et j'ai vraiment apprécié cette franchise. Vlad a tout installé avec minutie, en veillant à ce que tout soit conforme à mes exigences. Le gabarit de perçage que je lui avais fourni n'était même pas à l'échelle, ce qui aurait pu avoir des conséquences désastreuses s'il n'avait pas été correctement géré, mais il a trouvé une solution et a fait un travail remarquable. Je suis extrêmement satisfait du résultat, et le prix était très raisonnable. »",
      "testimonials.author4": "— Maxime Lagacé",
      "testimonials.quote5": "« Je prends rarement le temps d'écrire un avis, mais Carrosserie Carte Blanche m'a pleinement satisfait. Je ne connais pas grand-chose en mécanique, mais le propriétaire a pris le temps de m'expliquer les problèmes et les a ensuite résolus efficacement. Il m'a facturé un prix bien inférieur à celui des autres garages (qui ont profité de mon ignorance en la matière). »",
      "testimonials.author5": "— Walid Galal",
      "testimonials.quote6": "« Le meilleur service d'entretien automobile que j'aie jamais vu ! Ils m'ont expliqué en détail tout ce qu'ils ont fait sur ma voiture et m'ont montré des photos des travaux effectués à chaque étape. J'espère avoir d'autres problèmes avec ma voiture, car je sais enfin où aller ! Chapeau ! »",
      "testimonials.author6": "— Konstantin Kurilenko",
      "contact.title": "Horaires & Contact",
      "contact.address": "Adresse :",
      "contact.phone": "Téléphone :",
      "hours.mon": "Lundi",
      "hours.tue": "Mardi",
      "hours.wed": "Mercredi",
      "hours.thu": "Jeudi",
      "hours.fri": "Vendredi",
      "hours.sat": "Samedi",
      "hours.sun": "Dimanche",
      "hours.closed": "Fermé",
      "form.title": "Demande de soumission",
      "form.name": "Nom",
      "form.email": "Courriel",
      "form.phone": "Téléphone",
      "form.message": "Message",
      "form.submit": "Envoyer",
      "form.note": "Le formulaire n'est pas encore actif.",
      "footer.rights": "Tous droits réservés.",
      "footer.creditLabel": "Fait par"
    },
    en: {
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.gallery": "Gallery",
      "nav.testimonials": "Testimonials",
      "nav.contact": "Contact",
      "hero.title": "Carte Blanche Auto Body",
      "hero.tagline": "Auto body repair, painting and paintless dent repair in Longueuil",
      "hero.callBtn": "Call now",
      "hero.quoteBtn": "Request a quote",
      "services.title": "Our services",
      "services.body.title": "Auto body repair",
      "services.body.text": "Complete restoration after an accident, panel alignment and structural repairs.",
      "services.paint.title": "Painting",
      "services.paint.text": "Professional painting with an exact vehicle color match, uniform and durable finish.",
      "services.pdr.title": "Paintless dent repair",
      "services.pdr.text": "Dent removal without damaging the original paint — fast and cost-effective.",
      "gallery.title": "Before / After",
      "gallery.intro": "A look at repairs completed in our shop.",
      "gallery.caption1": "Bumper repair",
      "gallery.caption2": "Door dent removal",
      "gallery.caption3": "Full paint job",
      "testimonials.title": "Testimonials",
      "testimonials.quote1": "\"Excellent service, professional team and very high-quality equipment. Meticulous work with attention to detail, always prioritizing the client's best interest.\"",
      "testimonials.author1": "— Cris Panush",
      "testimonials.quote2": "\"I highly recommend the garage, very professional, I do recommend. Thanks!\"",
      "testimonials.author2": "— Patrice Eugene",
      "testimonials.quote3": "\"Excellent service, an honest person who does impeccable work.\"",
      "testimonials.author3": "— Abderrahmane Haffaci",
      "testimonials.quote4": "\"I asked Vlad to install my Type R spoiler on my Honda Civic Sport Touring, along with custom taillights. I also had additional requests that required some electrical work. He was honest enough to decline that extra work so as not to risk damaging anything outside his expertise, and I really appreciated that honesty. Vlad installed everything meticulously, making sure it all matched my requirements. The drilling template I gave him wasn't even to scale, which could have had disastrous consequences if not handled properly, but he found a solution and did remarkable work. I'm extremely satisfied with the result, and the price was very reasonable.\"",
      "testimonials.author4": "— Maxime Lagacé",
      "testimonials.quote5": "\"I rarely take the time to write a review, but Carrosserie Carte Blanche fully satisfied me. I don't know much about mechanics, but the owner took the time to explain the issues to me and then resolved them efficiently. He charged me a much lower price than other garages (who had taken advantage of my lack of knowledge on the subject).\"",
      "testimonials.author5": "— Walid Galal",
      "testimonials.quote6": "\"The best auto service I've ever seen! They explained in detail everything they did to my car and showed me photos of the work done at every step. I hope to have more issues with my car, because I finally know where to go! Hats off!\"",
      "testimonials.author6": "— Konstantin Kurilenko",
      "contact.title": "Hours & Contact",
      "contact.address": "Address:",
      "contact.phone": "Phone:",
      "hours.mon": "Monday",
      "hours.tue": "Tuesday",
      "hours.wed": "Wednesday",
      "hours.thu": "Thursday",
      "hours.fri": "Friday",
      "hours.sat": "Saturday",
      "hours.sun": "Sunday",
      "hours.closed": "Closed",
      "form.title": "Request a quote",
      "form.name": "Name",
      "form.email": "Email",
      "form.phone": "Phone",
      "form.message": "Message",
      "form.submit": "Send",
      "form.note": "This form isn't active yet.",
      "footer.rights": "All rights reserved.",
      "footer.creditLabel": "Made by"
    }
  };

  var langToggle = document.getElementById("langToggle");
  var htmlEl = document.documentElement;
  var STORAGE_KEY = "cb-lang";

  function applyLanguage(lang) {
    var dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    htmlEl.setAttribute("lang", lang);
    if (langToggle) {
      var targetLang = lang === "fr" ? "en" : "fr";
      langToggle.setAttribute("data-target", targetLang);
      langToggle.setAttribute(
        "aria-label",
        targetLang === "en" ? "Switch to English" : "Passer en français"
      );
      var langTextEl = langToggle.querySelector(".lang-text");
      if (langTextEl) {
        langTextEl.textContent = lang.toUpperCase();
      }
    }
    localStorage.setItem(STORAGE_KEY, lang);
  }

  if (langToggle) {
    var savedLang = localStorage.getItem(STORAGE_KEY) || "fr";
    applyLanguage(savedLang);

    langToggle.addEventListener("click", function () {
      var current = htmlEl.getAttribute("lang") === "en" ? "en" : "fr";
      applyLanguage(current === "fr" ? "en" : "fr");
    });
  }
})();
