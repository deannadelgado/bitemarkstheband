/* =========================================
   Bite Marks Tumblr-Style Theme
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  setupLoadingScreen();
  setupMobileNavigation();
  setupLikeButtons();
  setupReblogButtons();
  setupSmoothNavigation();
});


/* =========================================
   Loading Screen
   ========================================= */

function setupLoadingScreen() {
  const loadingScreen = document.getElementById("loading-screen");

  if (!loadingScreen) {
    return;
  }

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      loadingScreen.classList.add("is-hidden");
    }, 800);
  });

  /*
   * Fallback:
   * If an image takes too long to load or fails,
   * remove the loading screen anyway.
   */
  window.setTimeout(() => {
    loadingScreen.classList.add("is-hidden");
  }, 3000);
}


/* =========================================
   Mobile Navigation
   ========================================= */

function setupMobileNavigation() {
  const menuButton = document.getElementById("mobile-menu-button");
  const navigation = document.getElementById("mobile-navigation");

  if (!menuButton || !navigation) {
    return;
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "close" : "menu";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "menu";
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "menu";
  });
}


/* =========================================
   Like Buttons
   ========================================= */

function setupLikeButtons() {
  const likeButtons = document.querySelectorAll(".like-button");

  likeButtons.forEach((button, index) => {
    const storageKey = `bite-marks-liked-${index}`;
    const savedState = window.localStorage.getItem(storageKey);

    if (savedState === "true") {
      setLikedState(button, true);
    }

    button.addEventListener("click", () => {
      const isLiked = !button.classList.contains("is-liked");

      setLikedState(button, isLiked);
      window.localStorage.setItem(storageKey, String(isLiked));
    });
  });
}


function setLikedState(button, isLiked) {
  const heart = button.querySelector(".heart");
  const label = button.querySelector(".action-label");

  button.classList.toggle("is-liked", isLiked);
  button.setAttribute("aria-pressed", String(isLiked));

  if (heart) {
    heart.textContent = isLiked ? "♥" : "♡";
  }

  if (label) {
    label.textContent = isLiked ? "liked" : "like";
  }
}


/* =========================================
   Reblog Buttons
   ========================================= */

function setupReblogButtons() {
  const reblogButtons = document.querySelectorAll(".reblog-button");

  reblogButtons.forEach((button, index) => {
    const storageKey = `bite-marks-reblogged-${index}`;
    const savedState = window.localStorage.getItem(storageKey);

    if (savedState === "true") {
      setRebloggedState(button, true);
    }

    button.addEventListener("click", () => {
      const isReblogged = !button.classList.contains("is-reblogged");

      setRebloggedState(button, isReblogged);
      window.localStorage.setItem(storageKey, String(isReblogged));
    });
  });
}


function setRebloggedState(button, isReblogged) {
  const label = button.querySelector(".action-label");

  button.classList.toggle("is-reblogged", isReblogged);
  button.setAttribute("aria-pressed", String(isReblogged));

  if (label) {
    label.textContent = isReblogged ? "reblogged" : "reblog";
  }
}


/* =========================================
   Smooth Navigation
   ========================================= */

function setupSmoothNavigation() {
  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const destination = link.getAttribute("href");

      if (!destination || destination === "#") {
        return;
      }

      const target = document.querySelector(destination);

      if (!target) {
        return;
      }

      event.preventDefault();

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

      window.history.replaceState(null, "", destination);
    });
  });
}
