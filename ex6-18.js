function imgchange18(){
  //画像を変更する
  document.getElementById('image18').src='./image/bulbon.gif';
  //3秒後に元の画像に戻す
setTimeout(function(){
  document.getElementById('image18').src='./image/bulbpff.gif';
},3000);
}
