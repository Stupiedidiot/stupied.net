var tooltips = document.querySelectorAll('.tooltip span');
tooltips.forEach(e => { e.classList.add('w-js') });

window.onmousemove = function (e) {
    var x = (e.clientX + 20) + 'px',
        y = (e.clientY + 20) + 'px';
    for (var i = 0; i < tooltips.length; i++) {
        tooltips[i].style.top = y;
        tooltips[i].style.left = x;
    }
};