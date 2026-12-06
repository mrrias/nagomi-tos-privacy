// ====== EDIT THESE ======
const CONFIG = {
  botName: "Nagomi",
  tagline: "A community bot for tickets, server guides, and useful commands.",
  serverName: "Nagomi Discord server",
  supportUrl: "https://discord.gg/VWuqRYqB3a",
  developerUrl: "https://github.com/mrrias",
  repositoryUrl: "https://github.com/mrrias/nagomi-bot",
  ownerName: "@._yumeka",
  effectiveDate: "6 December 2026",
};
// ========================

const cookieNames = {
  consent: "nagomi_cookie_consent",
  theme: "nagomi_theme",
};
const cookiePath =
  window.location.pathname.slice(
    0,
    window.location.pathname.lastIndexOf("/") + 1,
  ) || "/";
const secureCookieAttribute =
  window.location.protocol === "https:" ? "; Secure" : "";

function getCookie(name) {
  const prefix = `${name}=`;
  const cookie = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));

  return cookie ? cookie.slice(prefix.length) : null;
}

function setCookie(name, value) {
  document.cookie = `${name}=${value}; Max-Age=31536000; Path=${cookiePath}; SameSite=Lax${secureCookieAttribute}`;
  return getCookie(name) === value;
}

function deleteCookie(name) {
  document.cookie = `${name}=; Max-Age=0; Path=${cookiePath}; SameSite=Lax${secureCookieAttribute}`;
}

const cookiesAccepted = getCookie(cookieNames.consent) === "accepted";
if (!cookiesAccepted) {
  deleteCookie(cookieNames.theme);
}

const storedTheme = cookiesAccepted ? getCookie(cookieNames.theme) : null;

if (storedTheme === "light" || storedTheme === "dark") {
  document.documentElement.dataset.theme = storedTheme;
}

const themeMediaQuery = matchMedia("(prefers-color-scheme: dark)");
let hasManualTheme =
  document.documentElement.dataset.theme === "light" ||
  document.documentElement.dataset.theme === "dark";
let hasCookieConsent = cookiesAccepted;

function getCurrentTheme() {
  if (hasManualTheme) {
    return document.documentElement.dataset.theme;
  }

  return themeMediaQuery.matches ? "dark" : "light";
}

function updateThemeToggle(button) {
  const theme = getCurrentTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  button.dataset.nextTheme = nextTheme;
  button.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
  button.title = `Switch to ${nextTheme} mode`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const value = CONFIG[element.dataset.bind];
    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-href]").forEach((element) => {
    element.href = CONFIG[element.dataset.href];
  });

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const themeToggle = document.querySelector("[data-theme-toggle]");
  if (themeToggle) {
    updateThemeToggle(themeToggle);

    themeToggle.addEventListener("click", () => {
      const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      hasManualTheme = true;

      if (hasCookieConsent && !setCookie(cookieNames.theme, nextTheme)) {
        console.error("Could not save the theme preference cookie.");
      }

      updateThemeToggle(themeToggle);
    });

    themeMediaQuery.addEventListener("change", () => {
      if (!hasManualTheme) {
        updateThemeToggle(themeToggle);
      }
    });
  }

  const cookieNotice = document.querySelector("[data-cookie-notice]");
  const cookieAccept = document.querySelector("[data-cookie-accept]");
  const cookieReject = document.querySelector("[data-cookie-reject]");
  const cookieSettings = document.querySelector("[data-cookie-settings]");

  if (cookieNotice && cookieAccept && cookieReject && cookieSettings) {
    const closeCookieNotice = () => {
      cookieNotice.hidden = true;
    };

    const openCookieNotice = () => {
      cookieNotice.hidden = false;
      cookieReject.focus();
    };

    if (!hasCookieConsent) {
      cookieNotice.hidden = false;
    }

    cookieSettings.addEventListener("click", openCookieNotice);

    cookieAccept.addEventListener("click", () => {
      hasCookieConsent = true;
      const consentSaved = setCookie(cookieNames.consent, "accepted");

      if (!consentSaved) {
        console.error("Could not save the cookie consent preference.");
      }

      if (
        hasManualTheme &&
        !setCookie(cookieNames.theme, getCurrentTheme())
      ) {
        console.error("Could not save the theme preference cookie.");
      }

      closeCookieNotice();
      cookieSettings.focus();
    });

    cookieReject.addEventListener("click", () => {
      deleteCookie(cookieNames.consent);
      deleteCookie(cookieNames.theme);
      hasCookieConsent = false;
      hasManualTheme = false;
      document.documentElement.removeAttribute("data-theme");

      if (themeToggle) {
        updateThemeToggle(themeToggle);
      }

      closeCookieNotice();
      cookieSettings.focus();
    });
  }

  const menuToggle = document.querySelector("[data-menu-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  if (menuToggle && siteNav) {
    const setMenuOpen = (isOpen) => {
      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        `${isOpen ? "Close" : "Open"} navigation menu`,
      );
      menuToggle.title = `${isOpen ? "Close" : "Open"} navigation menu`;
      siteNav.classList.toggle("is-open", isOpen);
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Hero chat demo: types one command, then shows the bot's reply.
  const chat = document.getElementById("chat");
  if (!chat) {
    return;
  }

  const command = "/help";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const name = CONFIG.botName;
  const reply = `<p class="msg"><b>${name}</b> <small>BOT</small><br>Need more options? Try /commands.</p>`;
  const earlier = "<p class=\"msg\"><b>Sam</b><br>Is the bot online?</p>";

  chat.innerHTML =
    earlier +
    `<p class="msg"><b>Alex</b><br><span class="cmd" id="typed"></span><span class="cursor">&nbsp;</span></p><div id="out"></div>`;

  const typed = document.getElementById("typed");
  const output = document.getElementById("out");

  if (reduceMotion) {
    typed.textContent = command;
    output.innerHTML = reply;
    return;
  }

  let index = 0;
  const typingInterval = setInterval(() => {
    typed.textContent = command.slice(0, ++index);

    if (index >= command.length) {
      clearInterval(typingInterval);
      setTimeout(() => {
        output.innerHTML = reply;
      }, 500);
    }
  }, 180);
});
