'use strict';

const colorPreview = document.getElementById('color-preview');

const redSlider = document.getElementById('red-slider');
const greenSlider = document.getElementById('green-slider');
const blueSlider = document.getElementById('blue-slider');

const redValue = document.getElementById('red-value');
const greenValue = document.getElementById('green-value');
const blueValue = document.getElementById('blue-value');

const colorCode = document.getElementById('color-code');

function updateColor() {
    const r = parseInt(redSlider.value);
    const g = parseInt(greenSlider.value);
    const b = parseInt(blueSlider.value);

    redValue.textContent = r;
    greenValue.textContent = g;
    blueValue.textContent = b;

    const color = `rgb(${r}, ${g}, ${b})`;

    colorPreview.style.backgroundColor = color;

    colorCode.textContent = `RGB(${r}, ${g}, ${b})`;
};

redSlider.addEventListener('input', updateColor);
greenSlider.addEventListener('input', updateColor);
blueSlider.addEventListener('input', updateColor);

const presetButtons = document.querySelectorAll('.preset-color');

presetButtons.forEach(button => {
    button.addEventListener('click', function() {
        const rgbString = this.getAttribute('data-rgb');

        const [r, g, b ] = rgbString.split(',').map(Number);

        redSlider.value = r;
        greenSlider.value = g;
        blueSlider.value = b;

        updateColor();
    });
});

const randomBtn = document.getElementById('random-btn');

randomBtn.addEventListener('click', function() {
    const r = Math.floor(Math.random() * 256); 
    const g = Math.floor(Math.random() * 256); 
    const b = Math.floor(Math.random() * 256); 

    redSlider.value = r;
    greenSlider.value = g;
    blueSlider.value = b;
  
  updateColor();
});



