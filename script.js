function change() {
  var sel = document.getElementById("sel");
  var img = document.getElementById("player");
  img.src = sel.options[sel.selectedIndex].value;
}

function yellowBg() {
  document.getElementById("box").style.backgroundColor = "yellow";
}
