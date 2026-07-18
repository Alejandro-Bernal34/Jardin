// 1. Mensajes de las flores y carta final
const cartasFlores = {
    tulipan: {
        titulo: "Tulipán🌷",
        texto: "Así como el significado del tulipán, lo que siento por ti es un amor honesto y puro, así como la ilusión de poder tener toda mi vida junto a ti."
    },
    rosa: {
        titulo: "Rosa 🌹",
        texto: "Así como la rosa lo dice, tu ser, tu persona, tu personalidad, tu cuerpo, tu forma de amar... todo, absolutamente todo de ti me encanta."
    },
    loto: {
        titulo: "Flor de Loto ✨",
        texto: "La flor de loto representa la paz, así como la que tú me das a mí. El saber que estás conmigo me hace feliz; te agradezco porque cada día me sacas una sonrisa y haces que mis días malos sean buenos con un simple mensaje."
    },
    jazmin: {
        titulo: "Jazmín 🤍",
        texto: "El jazmín representa la pureza, fidelidad y amabilidad. Con esto quiero agradecer los momentos que hemos tenido; ya sean buenos o malos, agradezco que siempre sean estando a tu lado."
    },
    sakura: {
        titulo: "Flor de Cerezo 🌸",
        texto: "La flor de cerezo representa la belleza de la vida, el florecimiento y lo valioso que es disfrutar cada segundo juntos. Por eso quiero decirte que me encanta pasar tiempo hablando contigo, ya sea por llamada o por mensaje, y espero que nuestra vida juntos dure para siempre."
    },
    final: {
        titulo: "Para el amor de mi vida ❤️",
        texto: "Felices dos meses, mi amor. Este jardín es solo una pequeña muestra de lo mucho que significas para mí. Gracias por todo lo que hemos vivido y por todo lo que hemos hecho. Sé que te hago enojar mucho, que mis acciones y palabras no siempre son las mejores, y sé que me falta mucho para ser el mejor... pero te prometo que hago todo lo posible por mejorar cada día. Tal vez muchas veces me siento mal por cosas que a lo mejor no debería, y te pido perdón por sobrepensar todo; créeme que hago todo lo posible por confiar en lo que me dices y pensar que es verdad. Perdón por todo eso, y espero que en verdad lleguemos a vivir toda la vida juntos."
    }
};

// 2. Elementos del DOM
const botonEntrar = document.getElementById('entrar');
const botonCerrar = document.getElementById('cerrar');
const botonCartaFinal = document.getElementById('btnCartaFinal');
const botonRegresar = document.getElementById('btnRegresar');
const pantallaInicio = document.getElementById('inicio');
const pantallaJardin = document.getElementById('jardin');
const modal = document.getElementById('modal');
const tituloCarta = document.getElementById('tituloCarta');
const textoCarta = document.getElementById('textoCarta');
const flores = document.querySelectorAll('.flor');

// 3. Audio
const musica = new Audio('Ricardo Montaner - Bésame.mp3');
musica.loop = true;
musica.volume = 0.5;

// Activar música con cualquier interacción inicial
const activarMusicaInicial = () => {
    musica.play().then(() => {
        document.removeEventListener('click', activarMusicaInicial);
    }).catch(err => console.log("Esperando interacción..."));
};
document.addEventListener('click', activarMusicaInicial);

// 4. Cambios de pantalla (Entrar y Regresar)
botonEntrar.addEventListener('click', (e) => {
    e.stopPropagation();
    pantallaInicio.classList.add('oculto');
    pantallaJardin.classList.remove('oculto');
    musica.play().catch(err => console.log(err));
});

botonRegresar.addEventListener('click', (e) => {
    e.stopPropagation();
    pantallaJardin.classList.add('oculto');
    pantallaInicio.classList.remove('oculto');
});

// 5. Abrir cartas de las flores
flores.forEach(flor => {
    flor.addEventListener('click', (e) => {
        e.stopPropagation();
        const tipoFlor = flor.getAttribute('data-flor');
        
        if (tipoFlor && cartasFlores[tipoFlor]) {
            tituloCarta.innerText = cartasFlores[tipoFlor].titulo;
            textoCarta.innerText = cartasFlores[tipoFlor].texto;
            modal.classList.remove('oculto');
        }
    });
});

// Abrir carta final
botonCartaFinal.addEventListener('click', (e) => {
    e.stopPropagation();
    tituloCarta.innerText = cartasFlores.final.titulo;
    textoCarta.innerText = cartasFlores.final.texto;
    modal.classList.remove('oculto');
});

// Cerrar carta modal
botonCerrar.addEventListener('click', (e) => {
    e.stopPropagation();
    modal.classList.add('oculto');
});

// 6. Lluvia de pétalos
function crearLluviaDePetalos() {
    const contenedor = document.getElementById('contenedor-petalos');
    if(!contenedor) return;
    
    const cantidadPetalos = 20; 

    for (let i = 0; i < cantidadPetalos; i++) {
        const petalo = document.createElement('div');
        petalo.classList.add('petalo');

        const randomLeft = Math.random() * 100;
        const randomSize = Math.random() * 8 + 8;
        const randomTime = Math.random() * 6 + 6;
        const randomDelay = Math.random() * 8;
        const randomDrift = (Math.random() - 0.5) * 150;
        const randomRotation = (Math.random() * 360) + 360;
        const randomOpacity = Math.random() * 0.4 + 0.5;

        petalo.style.setProperty('--left-p', `${randomLeft}%`);
        petalo.style.setProperty('--size', `${randomSize}px`);
        petalo.style.setProperty('--time', `${randomTime}s`);
        petalo.style.setProperty('--delay', `${randomDelay}s`);
        petalo.style.setProperty('--drift', `${randomDrift}px`);
        petalo.style.setProperty('--rotation', `${randomRotation}deg`);
        petalo.style.setProperty('--opacity', randomOpacity);

        contenedor.appendChild(petalo);
    }
}
crearLluviaDePetalos();