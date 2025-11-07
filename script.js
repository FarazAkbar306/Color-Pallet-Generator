// Todos: Add functionality to copy color code on click
// Todos: Add localStorage to save last generated colors.

let generate = document.getElementById("btn-generate"); 

// Color Boxes and Codes
let color1 = document.getElementById("color-1");
let color2 = document.getElementById("color-2");
let color3 = document.getElementById("color-3");
let color4 = document.getElementById("color-4");
let color5 = document.getElementById("color-5");
let color6 = document.getElementById("color-6");
let code1 = document.getElementById("code-1")
let code2 = document.getElementById("code-2")
let code3 = document.getElementById("code-3")
let code4 = document.getElementById("code-4")
let code5 = document.getElementById("code-5")
let code6 = document.getElementById("code-6")

// Color Format Buttons

let hex = document.getElementById("hex");
let rgb = document.getElementById("rgb");
let hsl = document.getElementById("hsl");

// Generate Random Hex Color

function randomHex () {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;

}

// Generate Random RGB Color
function randomRGB () {
  let r = Math.floor(Math.random() * 255); 
  let g = Math.floor(Math.random() * 255); 
  let b = Math.floor(Math.random() * 255); 

  return `rgb(${r}, ${g}, ${b})`;
}

// Generate Random HSL Color
function randomHSL () {
  let h = Math.floor(Math.random() * 360); 
  let s = Math.floor(Math.random() * 100); 
  let l = Math.floor(Math.random() * 100); 

  return `hsl(${h}, ${s}%, ${l}%)`;
}

// Generate Colors on Button Click


  // color 1

generate.addEventListener("click", function() {
  if (hex.checked) {
    let color = randomHex();
    color1.style.backgroundColor = color;
    code1.innerText = color;

  } else if (rgb.checked) {
    let color = randomRGB();
    color1.style.backgroundColor = color;
    code1.innerText = color;

  } else if (hsl.checked) {
    let color = randomHSL(); 
    color1.style.backgroundColor = color; 
    code1.innerText = color;
  }

});

  // color 2

generate.addEventListener("click", function() {
  if (hex.checked) {
    let color = randomHex();
    color2.style.backgroundColor = color;
    code2.innerText = color;2
  } else if (rgb.checked) {
    let color = randomRGB();
    color2.style.backgroundColor = color;
    code2.innerText = color;

  } else if (hsl.checked) {
    let color = randomHSL(); 
    color2.style.backgroundColor = color; 
    code2.innerText = color;
  }
});

  // color 3
generate.addEventListener("click", function() {
  if (hex.checked) {
    let color = randomHex();
    color3.style.backgroundColor = color;
    code3.innerText = color;

  } else if (rgb.checked) {
    let color = randomRGB();
    color3.style.backgroundColor = color;
    code3.innerText = color;

  } else if (hsl.checked) {
    let color = randomHSL(); 
    color3.style.backgroundColor = color; 
    code3.innerText = color;
  }
});

  // color 4
generate.addEventListener("click", function() {
  
  if (hex.checked) {
    let color = randomHex();
    color4.style.backgroundColor = color;
    code4.innerText = color;

  } else if (rgb.checked) {
    let color = randomRGB();
    color4.style.backgroundColor = color;
    code4.innerText = color;

  } else if (hsl.checked) {
    let color = randomHSL(); 
    color4.style.backgroundColor = color; 
    code4.innerText = color;
  }
});
generate.addEventListener("click", function() {
    let color = randomColor();
    color4.style.backgroundColor = color;
    code4.innerText = color;
});
generate.addEventListener("click", function() {
  if (hex.checked) {
    let color = randomHex();
    color5.style.backgroundColor = color;
    code5.innerText = color;

  } else if (rgb.checked) {
    let color = randomRGB();
    color5.style.backgroundColor = color;
    code5.innerText = color;

  } else if (hsl.checked) {
    let color = randomHSL(); 
    color5.style.backgroundColor = color; 
    code5.innerText = color;
  }
});
generate.addEventListener("click", function() {
  if (hex.checked) {
    let color = randomHex();
    color6.style.backgroundColor = color;
    code6.innerText = color;

  } else if (rgb.checked) {
    let color = randomRGB();
    color6.style.backgroundColor = color;
    code6.innerText = color;

  } else if (hsl.checked) {
    let color = randomHSL(); 
    color6.style.backgroundColor = color; 
    code6.innerText = color;
  }
});