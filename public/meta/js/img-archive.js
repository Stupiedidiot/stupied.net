var TARGET;
const TARGET_FILTER = document.getElementById("archive_filter"); 
const TARGET_INFO = "/" + TARGET_FILTER.dataset.col;

// TODO: better way to go about this lol
const FOLDER_IMG = TARGET_INFO + "/img/"; // make sure it always end with a backslash!
const JSON_FILE = TARGET_INFO + "/main.json";

const MODE_HTML = document.getElementById('archive_mode');

const PAGE = new URL(window.location.href);
var query = "";
var separator = '+';

if (PAGE.searchParams.has('t')) {
  query = PAGE.searchParams.get('t');
}

let archive_item = (el)=>{
  let res = document.createElement('div');
  res.dataset.tags = el.tags;
  res.classList.add('art-archive-item');

  res.style.setProperty('--width', el.dime[0]);
  res.style.setProperty('--height', el.dime[1]);

  let link = document.createElement('a');
  link.href = el.url;
  link.title = el.title;

  let img = document.createElement('img');
  img.src = el.thumbnail;
  img.alt = el.alt;
  img.loading = 'lazy';
  link.append(img);

  let info = document.createElement('div');
  info.className = 'art-archive-info';

  let title = document.createElement('h3');
  title.className = 'art-archive-title';
  title.textContent = el.title;
  info.append(title);

  if (el.tags !== undefined) {
    let tags = document.createElement('div');
    tags.classList.add('art-archive-tags');
    
    let tags_arr = el.tags.split(' ');
    tags_arr.forEach(tag => {
      let button = document.createElement('button');
      button.setAttribute('onclick', `getChecked('${tag}')`);
      button.textContent = tag;
      tags.append(button);
    });
    info.append(tags);
  }

  res.append(link);
  res.append(info);
  return res;
}

let jump_up = ()=>{
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

start();

async function start() {
  var data = await Paginate.get_data(JSON_FILE);
  if (query) {
    data = sortEm(data);
  }

  const ARCHIVE = new Paginate({
    "name": "archive",
    "data": data,
    "per_page": 32,
    "create": archive_item,
    "trigger": jump_up
  });
}

function getChecked(value) {
  let result = '';
  if (value === undefined) {
    // if clicking the filter button
    let checked = document.querySelectorAll('input:checked');
    checked.forEach(check => {
      result += check.value + separator;
    });
    result = result.slice(0, result.length - 1)
    PAGE.searchParams.set('t', result);

    let mode = MODE_HTML.value;
    PAGE.searchParams.set('m', mode);
  } else {
    // if clicking the tag from item
    if (e = PAGE.searchParams.get('t'))
      result += e + separator;

    result += value;
    PAGE.searchParams.set('t', result);
  }
  window.location.href = PAGE.toString();
}

function rmChecked(value) { 
  const newTags = query.split(separator).filter(tag => tag !== value).join(separator);

  if (newTags) {
    PAGE.searchParams.set("t", newTags);
  } else {
    PAGE.searchParams.delete("t");
  }
  window.location.href = PAGE.toString();
}

function sortEm(DATA) {
  let mode = PAGE.searchParams.get('m'); 
  if (mode) MODE_HTML.value = mode;
  
  let tags = new Set(query.split(separator));
  tags = Array.from(tags);

  renderTags(tags);

  if (mode == 'not') {
    // NOT
    for (let i = DATA.length - 1; i >= 0; i--) {
      if (DATA[i].tags === undefined) continue;
      let set_goal = compTags(DATA[i].tags, tags);
      
      if (set_goal[0] < set_goal[2]) {
        DATA.splice(i, 1);
      }
    }
  } else if (mode == 'or') {
    // OR
    for (let i = DATA.length - 1; i >= 0; i--) {
      if (DATA[i].tags === undefined) continue;
      let set_goal = compTags(DATA[i].tags, tags);
      
      if (set_goal[0] >= set_goal[2]) {
        DATA.splice(i, 1);
      }
    }
  } else {
    // AND
    for (let i = DATA.length - 1; i >= 0; i--) {
      if (DATA[i].tags === undefined) continue;
      let set_goal = compTags(DATA[i].tags, tags);
      
      if (set_goal[0] !== set_goal[1]) {
        DATA.splice(i, 1);
      }
    }
  }

  return DATA;
}

function compTags(dataset, tags) {
  let data = dataset.split(" "); 
  let mixed = tags.concat(data);
  let goal = mixed.length - tags.length;
  let set = new Set(mixed).size;
  return [set, goal, mixed.length];
}

function renderTags(tags) {
  tags.forEach(tag => {
    if (e = document.getElementById(tag)) { 
      e.closest('details').open = true;
      e.checked = true;
    }

    let span = document.createElement("span");
    span.className = 'icon-close-outline';

    let name = document.createElement("span");
    name.textContent = tag;
    
    let btn = document.createElement("button");
    btn.setAttribute('onclick', `rmChecked("${tag}")`)
    btn.prepend(tag)
    btn.prepend(span)
    
    TARGET_FILTER.append(btn)
    TARGET_FILTER.classList.remove('hidden');
  });
}

function toggleView() {
  if (TARGET.classList.contains('default')) {
    TARGET.classList.replace('default', 'justified-gallery')
  } else { 
    TARGET.classList.replace('justified-gallery', 'default')
  }
}