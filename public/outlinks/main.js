const STARS = document.querySelectorAll('.star');

init();

async function init(){
    let data = await Paginate.get_data("./main.json");
    data = Paginate.shuffle(data);

    let planets_item = function(data){
        let item = document.createElement("li");

        let lnk = document.createElement("a");
        lnk.textContent = data.title;
        lnk.dataset.img = data.thumbnail;
        lnk.href = "#" + data.slug;
        item.append(lnk);

        return item;
    }

    let planets_trigger = function(instance){
        let planets = instance.target.content.querySelectorAll('a');
        for(let i = 0; i < planets.length; i++){
            STARS[i].href = planets[i].getAttribute('href');
            STARS[i].querySelector('span > img').src = planets[i].dataset.img;
        }
    }
    const PLANETS = new Paginate({
        "name": "planets",
        "data": data,
        "per_page": 11,
        "create": planets_item,
        "trigger": planets_trigger
    });

    let buttons_item = function(data){
        if(!data.button) return null;
        let item = document.createElement("a");
        item.title = data.title;
        item.href = data.url;

        let img = document.createElement("img");
        img.src = data.button;
        item.append(img);
        
        return item;
    }

    data = data.filter((e) => e.button);
    const BUTTONS = new Paginate({
        "name": "buttons",
        "data": data,
        "per_page": 24,
        "create": buttons_item
    });
}

// TODO: Should clean this up lol ===================================
scrollToTop()
document.body.setAttribute('onclick', 'closeView()');

const webgarden = [
    '<iframe src="https://stupied.net/webgardens/v1/index.html" height="250px" width="250px" scrolling="no" loading="lazy"></iframe>',
    '<iframe src="https://stupied.net/webgarden.html" height="250px" width="250px" scrolling="no" loading="lazy"></iframe>'
]
const button = [
    '<a href="https://stupied.net/" target="_blank"><img src="https://stupied.net/meta/button-v1.png" alt="stupied"></a>',
    '<a href="https://stupied.net/" target="_blank"><img src="https://stupied.net/meta/button.png" alt="stupied"></a>'
]
const link = '<a href="https://stupied.net/" target="_blank">Stupied</a>'


const DEFAULTS = {
    "selected": document.getElementById("solar-system"),
    "speedZoom": 25,
    "speedY": 25,
    "speedX": 50
}

DEFAULTS.style = getComputedStyle(DEFAULTS.selected);

document.onkeydown = function (event) {
    if (document.activeElement === document.querySelector("body")) {
        switch (event.keyCode) {
            case 65: // left
                changeX(DEFAULTS.speedX);
                break;
            case 87: // up
                changeY(DEFAULTS.speedY);
                break;
            case 68: // right
                changeX(-DEFAULTS.speedX);
                break;
            case 83: // down
                changeY(-DEFAULTS.speedY);
                break;

            case 73: // letter i
                changeScale(DEFAULTS.speedZoom);
                break;
            case 79: // letter o
                changeScale(-DEFAULTS.speedZoom);
                break;
        }
    }
}

onresize = scrollToTop

function changeX(speed) {
    valueCurrent = parseInt(DEFAULTS.style.getPropertyValue("--x"));
    valueNew = (valueCurrent + speed) + "deg";
    DEFAULTS.selected.style.setProperty('--x', valueNew);
}

function changeY(speed) {
    let valueCurrent = parseInt(DEFAULTS.style.getPropertyValue("--y"));
    let valueNew = (valueCurrent + speed);

    if (valueNew > 70) {
        valueNew = 70;
    } else if (valueNew < 30) {
        valueNew = 30;
    }

    valueNew = valueNew + "deg"
    DEFAULTS.selected.style.setProperty('--y', valueNew);
}

function changeScale(speed) {
    valueCurrent = parseInt(DEFAULTS.style.getPropertyValue("--zoom"))
    valueNew = (valueCurrent + speed)

    if (valueNew > 150) {
        valueNew = 150
    } else if (valueNew < 50) {
        valueNew = 50
    }

    valueNew = valueNew + "%"
    DEFAULTS.selected.style.setProperty('--zoom', valueNew)
}

function scrollToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

const VIEWER = document.getElementById("view");
function closeView() {
    if (VIEWER.contains(event.target) === false) {
        window.location.replace("#");
    }
}

function copyText(text) {
    navigator.clipboard.writeText(text);
    alert("You have copied the following: \n" + text + "\n\n Kindly paste it on your website");
}