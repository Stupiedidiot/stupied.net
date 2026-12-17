---
layout: none
---
const WARNED = localStorage.getItem("warned");
const THEME_VER = "theme_v2";
const THEME = localStorage.getItem(THEME_VER);

if (THEME) {
  themeSwap(THEME);
}

const USER_AGENT = navigator.userAgent.toLowerCase();
const CRAWLERS = {
  {%- for e in site.data.meta.crawlers -%}
    {{ e | downcase | jsonify}}: true
    {%- unless forloop.last -%},{%- endunless -%}
  {%- endfor -%}
}

if (  
  WARNED != "true" &&
  window.location.pathname != "/meta/warning" &&
  !CRAWLERS[USER_AGENT] &&
  window.location.hostname !== "web.archive.org"
) {  
  window.location.href = '/meta/warning?' + window.location.pathname + window.location.search;
}

// light+light
function themeSwap(theme) {
  let [name, giscus] = theme.split("+"); 
  document.querySelector('html').dataset.stupiedTheme = name;
  themeSwapGiscus(giscus);
}

function themeSet(theme) {
  localStorage.setItem(THEME_VER, theme);
  themeSwap(theme);
}

function themeSwapGiscus(theme) {
  const iframe = document.querySelector('iframe.giscus-frame');
  if (!iframe) return;

  iframe.contentWindow.postMessage(
    {
      giscus: {
        setConfig: {
          theme: theme ? theme : "preferred_color_scheme"
        }
      }
    },
    'https://giscus.app'
  );

  document.addEventListener('DOMContentLoaded', ()=>{
    document.querySelector('script[src="https://giscus.app/client.js"]')?.setAttribute('data-theme', theme);
  })
}

var STICKY_CLIKED;
document.addEventListener('DOMContentLoaded', () => {
  const STICKY_E = document.getElementById('page-sticky');
  if (!STICKY_E) return;

  let scrollMax = getThreshold();

  function getThreshold() {
    return (document.documentElement.scrollHeight - window.innerHeight) / 2;
  }

  function updatePosition() {
    const isTop = window.scrollY < scrollMax;
    STICKY_E.classList.toggle('top', !isTop);
    STICKY_E.classList.toggle('bottom', isTop);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updatePosition();
        ticking = false;
      });
      ticking = true;
    }
  });

  window.addEventListener('resize', () => {
    scrollMax = getThreshold();
    updatePosition();
  });

  STICKY_CLIKED = function () {
    scrollMax = getThreshold();
    updatePosition();
  }

  updatePosition();
});

function randomArt(folder) {
  fetch("/" + folder + "/main.json")
    .then((response) => response.json())
    .then((art) => {
      randomNum = Math.floor(Math.random() * art.length);
      window.location.href = art[randomNum].url;
    })
}