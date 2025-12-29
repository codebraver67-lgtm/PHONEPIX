let pencolor="transparent";

function pencolorr(pen){
pencolor = pen ;
}

function setPixelColour(pixel) {
pixel.style.backgroundColor = pencolor;
}


document.getElementById("drop1").addEventListener("click", function() {
  document.body.style.background = "linear-gradient(to bottom, #adcdffff, #ffffff, #adcdffff)";
  document.getElementById("bigtitle").style.color = "#0033FF";
  document.getElementById("bigtitle").style.textShadow = "2px 2px 5px #96a2d2ff";
  document.getElementById("navbar").style.background = "#ced8ff";
  document.getElementById("startbutton").style.background = "#ced8ff";
});
document.getElementById("drop2").addEventListener("click", function() {
  document.body.style.background = "linear-gradient(to bottom, #ffcfed, #ffffff, #ffcfed)";
  document.getElementById("bigtitle").style.color = "#ff2bcd";
  document.getElementById("bigtitle").style.textShadow = "2px 2px 5px #eb88d9";
  document.getElementById("navbar").style.background = "#ffa2f4";
  document.getElementById("startbutton").style.background = "#ffa2f4";
});