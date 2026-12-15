function bmi710(){
  var height= document.getElementById('height710').value;
  var weight= document.getElementById('weight710').value;

  var bmi=weight / (height / 100 * height / 100);

if(bmi < 18.5) {
  alert('低体重');
} else {
  if(bmi < 25) {
    alert('普通');
  } else {
    alert('肥満');
  }
}
}
