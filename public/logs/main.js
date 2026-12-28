var categories = [
    "c", // crafted
    "w", // wrote
    "p" // played
]

const TARGET = document.getElementById("log_target");
const TARGET_NEXT = document.getElementById("nextprev_next");
const TARGET_PREV = document.getElementById("nextprev_prev");
const TARGET_CURR = document.getElementById("nextprev_curr");

var year;
var month;
var ctr = 0;
var months = ["January","February","March","April","May","June", "July","August","September","October","November","December"];
var micro;

const DATE_CURRENT = new Date();
const QUERY = new URL(window.location.href);

if (QUERY.searchParams.has('y')){
    year = parseInt(QUERY.searchParams.get('y'));
} else {
    year = DATE_CURRENT.getFullYear();
}

if (QUERY.searchParams.has('m')){
    month = parseInt(QUERY.searchParams.get('m'));
} else {
    month = DATE_CURRENT.getMonth();;
}

const DATE_SELECTED = new Date(year, month + 1, 0);
document.querySelector('h1').textContent = months[month] + " " + year; 
TARGET_NEXT.href = "./?y=" + ((month == 11)? (year + 1) : year) + "&m=" + ((month + 1) % 12);
TARGET_PREV.href = "./?y=" + ((month == 0)? (year - 1) : year) + "&m=" + ((month == 0)? 11 : (month - 1));
TARGET_CURR.href = "./?y=" + DATE_CURRENT.getFullYear() + "&m=" +  DATE_CURRENT.getMonth();


// BUILD CALENDAR START
if(DATE_SELECTED.getDay() != 6){
    add_spacing(DATE_SELECTED.getDay() + 1);
}

for (let i = 1; i <= DATE_SELECTED.getDate(); i++) {
    let el = document.createElement('li');
    el.id = "day-" + i;

    let label = document.createElement('span');
    label.className = 'calendar-date';
    label.textContent = i;
    
    el.append(label);
    add_to_cal(el);
}

if (ctr % 7 !== 0) {
    add_spacing(7 - (ctr % 7));
}

init();

async function init() {
    let data = await fetch("main.json?v=" + new Date());
    data = await data.json(); 


    var link = document.createElement('button');
    link.className = 'calendar-link';
    link.role = 'button';

    let idx = 0;
    let micro_data = [];
    let micro_btns = [];

    if (data[year] && data[year][month]){
        days = data[year][month];
        for(const day of days){
            let tar = document.getElementById("day-" + day.day);
            
            if(day.txt){
                tar.dataset.index = idx++;
                tar.append(link.cloneNode(true));
                micro_btns.push(tar);
                
                day.day_txt = months[month] + " " + day.day + ", " + year;
                micro_data.push(day);
            }

            for (let i = 0; i < categories.length; i++) {
                let el = document.createElement("div");
                el.className = "yay";
                if(day[categories[i]]){
                    el.classList.add(categories[i]);
                }
                tar.append(el);
            }
        }
    }

    let p = document.createElement("div");
    p.classList.add("modal-content");
    p.id = "logs_modal";
    p.innerHTML = `
        <div class="modal-head padded border-dashed-bottom">
            <div id="logs_paginate_head" class="h3"></div>
            <button id="logs_modal_close" role="button" title="Close Popup">
            <span class="icon-close-outline"></span>
            </button>
        </div>

        <div id="logs_paginate_content" class="padded content"></div>

        <ul class="sub border-top border-accent">
            <li>
                <button id="logs_paginate_prev" title="View Previous">
                    <span class="icon-arrow-thin-left"></span>
                    <span>Prev</span>
                </button>
            </li>

            <li>    
                <button id="logs_paginate_next" title="View Next">
                    <span>Next</span>
                    <span class="icon-arrow-thin-right"></span>
                </button>
            </li>
        </ul>
    `;

    const MODAL = new Modal({
        "name": "logs",
        "modal": p,
        "targets": micro_btns
    });

    let micro_view = function(data){
        let item = document.createElement("div");
        item.innerHTML = data.txt;
        document.getElementById("logs_paginate_head").textContent = data.day_txt;
        return item;
    }

    const PAGINATE = new Paginate({
        "name": "logs",
        "data": micro_data,
        "create": micro_view
    });
    micro_btns.forEach(e => {
        e.addEventListener("click", ()=>{
            PAGINATE.switch_page(parseInt(e.dataset.index));
        });
    });
}

// FUNCTIONS
function add_spacing(n){
    for (let i = 0; i < n; i++) {
        let el = document.createElement('li');
        add_to_cal(el);
    }
}

function add_to_cal(el){
    TARGET.append(el);
    ctr++;
}