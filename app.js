const boton = document.querySelector('button');
const color = document.getElementById('color');
const arriba = document.getElementById('arriba')
const color2 = document.getElementById('color2')

function generarColorHexaAleatorio(){
    let digitos = '0123456789ABCDEF';
    let colorHex = '#';

    for (let i = 0; i < 6; i++)  {
        let indiceAleatorio = Math.floor(Math.random()* 16);
        colorHex += digitos[indiceAleatorio];
    }
    return colorHex;
}
boton.addEventListener('click', function() {
    let colorAleatorio = generarColorHexaAleatorio();
    let colorAntiguo = document.body.style.backgroundColor
    let colortextoantiguo= color.textContent;
    color2.textContent = colortextoantiguo;
    arriba.style.backgroundColor = colorAntiguo;
    color.textContent = colorAleatorio;
    document.body.style.backgroundColor = colorAleatorio;
});