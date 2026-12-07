function bmi(){
  var h =Number(document.getElementById('height').value);
  var w =Number(document.getElementById('weight').value);

  var result = w / ((h / 100) * ( h / 100));

alert(result);
}
