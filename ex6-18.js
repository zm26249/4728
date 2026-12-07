function imgchange18() {

    //電球をつける
    document.getElementById('image18').src = './image/bulbon.gif';
    //3秒後に電球を消す

    setTimeout(function() {
        document.getElementById('image18').src = './image/bulboff.gif';
    }, 3000);
}
