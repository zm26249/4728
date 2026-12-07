function imgchange18() {
    document.getElementById('image18').src = './image/bulb on.gif';

    setTimeout(function() {
        document.getElementById('image18').src = './image/bulboff.gif';
    }, 3000);
}
