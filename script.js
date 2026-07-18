// 1. Mensajes personalizados para cada flor y la carta final
const cartasFlores = {
    tulipan: {
        titulo: "Mi Tulipán Favorito 🌷",
        texto: "Así como el significado del tulipán, lo que siento por ti es un amor honesto y puro, así como la ilusión de poder tener toda mi vida junto a ti."
    },
    rosa: {
        titulo: "Una Rosa para ti 🌹",
        texto: "Así como la rosa lo dice, tu ser, tu persona, tu personalidad, tu cuerpo, tu forma de amar... todo, absolutamente todo de ti me encanta."
    },
    loto: {
        titulo: "Flor de Loto ✨",
        texto: "La flor de loto representa la paz, así como la que tú me das a mí. El saber que estás conmigo me hace feliz; te agradezco porque cada día me sacas una sonrisa y haces que mis días malos sean buenos con un simple mensaje."
    },
    jazmin: {
        titulo: "Aroma a Jazmín 🤍",
        texto: "El jazmín representa la pureza, fidelidad y amabilidad. Con esto quiero agradecer los momentos que hemos tenido; ya sean buenos o malos, agradezco que siempre sean estando a tu lado."
    },
    sakura: {
        titulo: "Flor de Cerezo 🌸",
        texto: "La flor de cerezo representa la belleza de la vida, el florecimiento y lo valioso que es disfrutar cada segundo juntos. Por eso quiero decirte que me encanta pasar tiempo hablando contigo, ya sea por llamada o por mensaje, y espero que nuestra vida juntos dure para siempre."
    },
    // NUEVO: Texto de la carta final
    // NUEVO: Texto de la carta final corregido
    final: {
        titulo: "Para el amor de mi vida ❤️",
        texto: "Felices dos meses, mi amor. Este jardín es solo una pequeña muestra de lo mucho que significas para mí. Gracias por todo lo que hemos vivido y por todo lo que hemos hecho. Sé que te hago enojar mucho, que mis acciones y palabras no siempre son las mejores, y sé que me falta mucho para ser el mejor... pero te prometo que hago todo lo posible por mejorar cada día. Tal vez muchas veces me siento mal por cosas que a lo mejor no debería, y te pido perdón por sobrepensar todo; créeme que hago todo lo posible por confiar en lo que me dices y pensar que es verdad. Perdón por todo eso, y espero que en verdad lleguemos a vivir toda la vida juntos."
    }
};

// 2. Elementos del DOM
const botonEntrar = document.getElementById('entrar');
const botonCerrar = document.getElementById('cerrar');
const botonCartaFinal = document.getElementById('btnCartaFinal'); // Nuevo
const pantallaInicio = document.getElementById('inicio');
const pantallaJardin = document.getElementById('jardin');
const modal = document.getElementById('modal');
const tituloCarta = document.getElementById('tituloCarta');
const textoCarta = document.getElementById('textoCarta');
const flores = document.querySelectorAll('.flor');

// 3. Objeto de audio para la música de fondo
const musica = new Audio('Ricardo Montaner - Bésame.mp3');
musica.loop = true;
musica.volume = 0.5;

// ==========================================
// 4. LOGICA PARA REPRODUCIR MÚSICA DESDE EL INICIO
// ==========================================

// Función que arranca la música y limpia el evento para que no se repita
const activarMusicaInicial = () => {
    musica.play().then(() => {
        // Si se logra reproducir, quitamos los detectores para que no vuelva a activarse al hacer más clics
        document.removeEventListener('click', activarMusicaInicial);
        document.removeEventListener('keydown', activarMusicaInicial);
    }).catch(error => {
        console.log("Esperando interacción real del usuario...", error);
    });
};

// Escucha si el usuario hace un clic o presiona una tecla en cualquier parte de la pantalla de inicio
document.addEventListener('click', activarMusicaInicial);
document.addEventListener('keydown', activarMusicaInicial);


// ==========================================
// 5. LÓGICA PARA CAMBIAR DE PANTALLA (ENTRAR AL JARDÍN)
// ==========================================
botonEntrar.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita interferencias con el clic global
    pantallaInicio.classList.add('oculto');
    pantallaJardin.classList.remove('oculto');
    
    // Por si acaso no había arrancado antes, nos aseguramos de que suene aquí
    musica.play().catch(err => console.log(err));
});

// NUEVO: Lógica para abrir la carta final
botonCartaFinal.addEventListener('click', () => {
    const contenidoFinal = cartasFlores.final;
    tituloCarta.innerText = contenidoFinal.titulo;
    textoCarta.innerText = contenidoFinal.texto;
    modal.classList.remove('oculto');
});

// ==========================================
// 6. LÓGICA PARA ABRIR LAS CARTAS DE LAS FLORES (Versión de prueba)
// ==========================================
flores.forEach(flor => {
    // Usamos 'click' normal ya que confirmamos que tus otros botones sí sirven con click/pointerdown
    flor.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Intentamos buscar el ID de la flor, o de la imagen que está adentro por si acaso
        let idFlor = flor.id || flor.getAttribute('data-flor');
        
        // Si el ID está vacío, buscamos si la imagen de adentro tiene el ID
        if (!idFlor) {
            const imagenAdentro = flor.querySelector('img');
            if (imagenAdentro) idFlor = imagenAdentro.id;
        }

        console.log("Flor tocada con ID:", idFlor);

        if (idFlor && cartasFlores[idFlor.toLowerCase().trim()]) {
            const contenido = cartasFlores[idFlor.toLowerCase().trim()];
            tituloCarta.innerText = contenido.titulo;
            textoCarta.innerText = contenido.texto;
            modal.classList.remove('oculto');
        } else {
            // Si el celular detecta el toque pero el ID está mal, te va a salir esta alerta
            alert("¡Tocaste una flor! Pero su ID es '" + idFlor + "' y no coincide con tus mensajes.");
        }
    });
});

// NUEVO: Lógica para regresar a la pantalla de inicio
botonRegresar.addEventListener('click', () => {
    pantallaJardin.classList.add('oculto');
    pantallaInicio.classList.remove('oculto');
});

// ==========================================
// LÓGICA PARA CREAR PÉTALOS CON MOVIMIENTO
// ==========================================

function crearLluviaDePetalos() {
    const contenedor = document.getElementById('contenedor-petalos');
    const cantidadPetalos = 30; // Ajusta este número si quieres más o menos pétalos

    for (let i = 0; i < cantidadPetalos; i++) {
        // Creamos el elemento HTML del pétalo
        const petalo = document.createElement('div');
        petalo.classList.add('petalo');

        // Generamos valores aleatorios para que cada pétalo sea único
        const randomLeft = Math.random() * 100; // Posición horizontal (0% a 100%)
        const randomSize = Math.random() * 10 + 8; // Tamaño (8px a 18px)
        const randomTime = Math.random() * 5 + 5; // Duración de caída (5s a 10s)
        const randomDelay = Math.random() * 10; // Retraso para que no caigan todos juntos
        const randomDrift = (Math.random() - 0.5) * 200; // Movimiento lateral (-100px a 100px)
        const randomRotation = (Math.random() * 360) + 360; // Giros (360 a 720 grados)
        const randomOpacity = Math.random() * 0.4 + 0.5; // Opacidad (0.5 a 0.9)

        // Asignamos estas variables aleatorias al CSS del pétalo
        petalo.style.setProperty('--left-p', `${randomLeft}%`);
        petalo.style.setProperty('--size', `${randomSize}px`);
        petalo.style.setProperty('--time', `${randomTime}s`);
        petalo.style.setProperty('--delay', `${randomDelay}s`);
        petalo.style.setProperty('--drift', `${randomDrift}px`);
        petalo.style.setProperty('--rotation', `${randomRotation}deg`);
        petalo.style.setProperty('--opacity', randomOpacity);

        // Agregamos el pétalo al contenedor
        contenedor.appendChild(petalo);
    }
}

// NUEVO: Iniciamos la lluvia de pétalos en cuanto carga la página
crearLluviaDePetalos();