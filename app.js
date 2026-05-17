let size = document.getElementById('size');
let bold = document.getElementById('bold');
let underline = document.getElementById('underline');
let italic = document.getElementById('italic');
let clear = document.getElementById('clear');
let para = document.getElementById('para');
let font = document.getElementById('font');
let color = document.getElementById('color');
let bg = document.getElementById('bg');
let left = document.getElementById('left');
let right = document.getElementById('right');
let center = document.getElementById('center');
let justify = document.getElementById('justify');

size.addEventListener('click' , ()=>{
    para.style.fontSize = size.value + "px";
})

bold.addEventListener('click', ()=>{
    para.style.fontWeight = 'bold';
});

underline.addEventListener('click', ()=>{
    para.style.textDecoration = 'underline';
});

italic.addEventListener('click', ()=>{
    para.style.fontStyle = 'italic';
});

clear.addEventListener('click' , ()=>{
    para.style = 'none';
})

font.addEventListener('click' , ()=>{
    para.style.fontFamily = font.value;
})

color.addEventListener('click' , ()=>{
    para.style.color = color.value;
})

bg.addEventListener('click' , ()=>{
    para.style.backgroundColor = bg.value;
})

left.addEventListener('click' , ()=>{
    para.style.textAlign = 'left';
})

right.addEventListener('click' , ()=>{
    para.style.textAlign = 'right';
})

center.addEventListener('click' , ()=>{
    para.style.textAlign = 'center';
})

justify.addEventListener('click' , ()=>{
    para.style.textAlign = 'justify';
})