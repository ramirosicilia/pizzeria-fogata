

const flecha_izquierda = document.getElementById("flecha-izquierda");
const flecha_derecha = document.getElementById("flecha-derecha");

const figure = document.querySelector(".menu figure");
const imagenes = document.querySelectorAll(".menu figure img");

const gap = 15;
const anchoImagen = imagenes[0].offsetWidth + gap;

let desplazamiento = 0;

function maxDesplazamiento() {
    // ancho total de todas las imágenes - ancho visible del contenedor
    const total = imagenes.length * anchoImagen - gap;
    return Math.max(0, total - figure.offsetWidth);
}

function mover() {
    imagenes.forEach((img) => {
        img.style.transform = `translateX(-${desplazamiento}px)`;
    });
}

flecha_derecha.addEventListener("click", () => {
    const max = maxDesplazamiento();

    if (desplazamiento >= max) {
        desplazamiento = 0; // vuelve al inicio
    } else {
        // avanza una imagen, pero sin pasarse del final
        desplazamiento = Math.min(desplazamiento + anchoImagen, max);
    }
    mover();
});

flecha_izquierda.addEventListener("click", () => {
    const max = maxDesplazamiento();

    if (desplazamiento <= 0) {
        desplazamiento = max; // salta al final
    } else {
        desplazamiento = Math.max(desplazamiento - anchoImagen, 0);
    }
    mover();
});

// Si cambia el tamaño de la ventana, reajusta para no quedar pasado
window.addEventListener("resize", () => {
    desplazamiento = Math.min(desplazamiento, maxDesplazamiento());
    mover();
}); 





const BASE_URL = location.hostname === "127.0.0.1" || location.hostname === "localhost"
    ? "http://127.0.0.1:5500"
    : "https://glistening-dasik-9fab98.netlify.app";

const pizzas = [
    {
        nombre: "Muzzarella",
        url: `${BASE_URL}/img/pizza-a.webp`,
        precio: 8500,
        descripcion: "Salsa de tomate casera, abundante queso mozzarella y aceitunas verdes."
    },
    {
        nombre: "Napolitana",
        url: `${BASE_URL}/img/pizza-b.webp`,
        precio: 9500,
        descripcion: "Salsa de tomate, mozzarella, rodajas de tomate fresco, ajo y orégano."
    },
    {
        nombre: "Jamón y Morrón",
        url: `${BASE_URL}/img/pizza-c.png`,
        precio: 10500,
        descripcion: "Mozzarella, jamón cocido, morrones asados y aceitunas."
    },
    {
        nombre: "Fugazzeta",
        url: `${BASE_URL}/img/pizza-d.jpg`,
        precio: 11000,
        descripcion: "Masa rellena con abundante mozzarella, cebolla salteada y orégano."
    },
    {
        nombre: "Cuatro Quesos",
        url: `${BASE_URL}/img/pizza-e.jpeg`,
        precio: 12000,
        descripcion: "Una combinación de mozzarella, queso azul, provolone y parmesano."
    },
    {
        nombre: "Calabresa",
        url: `${BASE_URL}/img/pizza-f.jpeg`,
        precio: 11000,
        descripcion: "Mozzarella, longaniza calabresa, salsa de tomate y aceitunas."
    },
    {
        nombre: "Especial",
        url: `${BASE_URL}/img/pizza-f.jpg`,
        precio: 11500,
        descripcion: "Mozzarella, jamón cocido, morrones, huevo duro y aceitunas."
    },
    {
        nombre: "Rúcula y Parmesano",
        url: `${BASE_URL}/img/pizza-g.jpg`,
        precio: 12000,
        descripcion: "Mozzarella, rúcula fresca, tomates cherry y escamas de parmesano."
    },
    {
        nombre: "Bacon",
        url: `${BASE_URL}/img/pizza-h.jpg`,
        precio: 12500,
        descripcion: "Mozzarella, panceta crocante, cebolla caramelizada y salsa especial."
    },
    {
        nombre: "Napolitana Especial",
        url: `${BASE_URL}/img/pizza-i.webp`,
        precio: 12000,
        descripcion: "Mozzarella, tomate fresco, jamón cocido, ajo, parmesano y orégano."
    },
    {
        nombre: "Vegetariana",
        url: `${BASE_URL}/img/pizza-i.webp`,
        precio: 10500,
        descripcion: "Mozzarella, champiñones, morrones, cebolla, tomate y aceitunas."
    },
    {
        nombre: "Provolone",
        url: `${BASE_URL}/img/pizza-3.jpg`,
        precio: 11500,
        descripcion: "Mozzarella, abundante queso provolone, parmesano y orégano."
    }
];

// SLIDER VENTAS

const overlayComida = document.querySelector(".container-info-comida");

imagenes.forEach(img => {
    img.addEventListener("click", (e) => {
        const pizza = pizzas.find(p => p.url == e.target.src);

        if (pizza) {
            overlayComida.classList.add("activo");

            // ¿ya está en el overlay?
            const existente = overlayComida.querySelector(
                `.overlay-flex-ventas[data-nombre="${pizza.nombre}"]`
            );

            if (existente) {
                existente.scrollIntoView({ behavior: "smooth", block: "center" });

                existente.classList.remove("resaltado");
                void existente.offsetWidth;   // reinicia la animación
                existente.classList.add("resaltado");
                return;
            }

            overlayComida.insertAdjacentHTML("beforeend", `
                <div class="overlay-flex-ventas item-nuevo" data-nombre="${pizza.nombre}">

                    <button type="button" class="btn-quitar" aria-label="Quitar">
                        <i data-lucide="x"></i>
                    </button>

                    <figure>
                        <img src="${pizza.url}" alt="">
                    </figure>

                    <div class="overlay-centrado">
                        <h2 class="overlay-h2">${pizza.nombre}</h2>
                        <p class="overlay-p">${pizza.descripcion}</p>
                        <p>Precio:<span> $${pizza.precio.toFixed()}</span></p>
                        <button type="button">Pedir</button>
                    </div>
                </div>
            `);

            // dibuja el icono de la X nueva
            lucide.createIcons();

            const ultimo = overlayComida.lastElementChild;
            const imgNueva = ultimo.querySelector("img");

            const irAlFinal = () => {
                ultimo.scrollIntoView({ behavior: "smooth", block: "end" });
            };

            if (imgNueva.complete) {
                irAlFinal();
            } else {
                imgNueva.addEventListener("load", irAlFinal, { once: true });
            }
        }
    });
});

overlayComida.addEventListener("click", (e) => {

    // cerrar todo el overlay
    if (e.target.closest("#boton-cerrar")) {
        overlayComida.classList.remove("activo");
        return;
    }

    // quitar una pizza con efecto de opacidad
    const botonQuitar = e.target.closest(".btn-quitar");

    if (botonQuitar) {
        const tarjeta = botonQuitar.closest(".overlay-flex-ventas");

        // se quitan las animaciones de entrada para que no pisen la de salida
        tarjeta.classList.remove("item-nuevo", "resaltado");
        tarjeta.classList.add("saliendo");

        tarjeta.addEventListener("animationend", () => {
            tarjeta.remove();

            // si no quedan pizzas, cierra el overlay
            if (!overlayComida.querySelector(".overlay-flex-ventas")) {
                overlayComida.classList.remove("activo");
            }
        }, { once: true });
    }
});



//VIDEOS SOBRE NOSOTROS

const videosNosotros = document.querySelectorAll(".video-nosotros");
const figureNosotros = document.querySelector(".sobre-nosotros figure");

let actual = 0; // único índice, lo usan irA(), ciclo() y la UI

// ====== CONFIG ======
const frases = [
    "El *fuego* hace la diferencia",
    "Masa madre, *48 horas* de paciencia",
    "Ingredientes frescos, *cero* atajos",
    "Del horno a tu mesa, *al instante*"
];

const DURACION = 9000;    // ms que dura cada video
const TRANSICION = 2300;  // ms: tiene que ser un poco mayor que el transition del clip-path en CSS

// ====== ELEMENTOS (se crean desde JS) ======
const overlay = document.createElement("div");
overlay.className = "overlay-nosotros";

const fraseEl = document.createElement("div");
fraseEl.className = "frase-video";

const contador = document.createElement("div");
contador.className = "contador-video";
contador.style.setProperty("--duracion", DURACION + "ms");

const numero = document.createElement("span");
const barrasWrap = document.createElement("div");
barrasWrap.className = "barras";

const barras = [...videosNosotros].map(() => {
    const b = document.createElement("div");
    b.className = "barra";
    b.innerHTML = "<i></i>";
    barrasWrap.appendChild(b);
    return b;
});

contador.append(numero, barrasWrap);
figureNosotros.append(overlay, fraseEl, contador);

// ====== FRASE: separa palabras y marca las *resaltadas* ======
function mostrarFrase(i) {
    fraseEl.className = "frase-video";
    fraseEl.innerHTML = "";

    let resaltar = false;

    frases[i].split(" ").forEach((texto, n) => {
        if (texto.startsWith("*")) resaltar = true;
        const limpio = texto.replace(/\*/g, "");

        const wrap = document.createElement("span");
        wrap.className = "palabra" + (resaltar ? " fuego" : "");
        wrap.style.setProperty("--i", n);
        wrap.innerHTML = `<span>${limpio}</span>`;
        fraseEl.appendChild(wrap);

        if (texto.endsWith("*")) resaltar = false;
    });

    void fraseEl.offsetWidth; // reflow para reiniciar la animación
    fraseEl.classList.add("visible");
}

function ocultarFrase() {
    fraseEl.classList.add("salida");
}

// ====== CONTADOR / BARRAS ======
function actualizarUI(i) {
    numero.textContent =
        String(i + 1).padStart(2, "0") + " / " +
        String(videosNosotros.length).padStart(2, "0");

    barras.forEach((b, n) => {
        b.classList.remove("activa", "llena");
        if (n < i) b.classList.add("llena");
    });
    void barras[i].offsetWidth;
    barras[i].classList.add("activa");
}

// ====== SLIDER ======
function irA(nuevoIndex) {
    const anterior = videosNosotros[actual];
    const nuevo = videosNosotros[nuevoIndex];

    if (anterior !== nuevo) {
        anterior.classList.remove("activado");
        anterior.classList.add("saliendo");
        setTimeout(() => anterior.classList.remove("saliendo"), TRANSICION);
    }

    void nuevo.offsetWidth; // reflow para que el clip-path arranque desde 0
    nuevo.classList.add("activado");
    nuevo.currentTime = 0;
    nuevo.play();

    actual = nuevoIndex;
    mostrarFrase(actual);
    actualizarUI(actual);
}

function ciclo() {
    setTimeout(ocultarFrase, DURACION - 800);
    setTimeout(() => {
        irA((actual + 1) % videosNosotros.length);
        ciclo();
    }, DURACION);
}

// ====== INICIO ======
videosNosotros[0].classList.add("activado");
mostrarFrase(0);
actualizarUI(0);
ciclo();  



// ====== MÚSICA AL LLEGAR AL SLIDER (una sola vez) ======
const URL_CANCION = "./audio/dowloaddddddd.wav"; // <- verificá que el nombre sea exacto

const musica = new Audio(URL_CANCION);
musica.volume = 0.6;
musica.preload = "auto";

let musicaIniciada = false;   // para que suene una sola vez
let sliderVisible = false;

function iniciarMusica() {
    if (musicaIniciada) return;
    musica.play()
        .then(() => {
            musicaIniciada = true;
            quitarEscuchasInteraccion();
        })
        .catch((err) => {
            // si el navegador bloquea el audio, se reintenta con la primera interacción
            console.warn("Audio bloqueado o no encontrado:", err.name, err.message);
        });
}

// el scroll NO cuenta como interacción: se reintenta en el primer click/tecla/toque
const eventosInteraccion = ["pointerdown", "keydown", "touchend"];

function alInteractuar() {
    if (sliderVisible) iniciarMusica();
}

function quitarEscuchasInteraccion() {
    eventosInteraccion.forEach(ev => window.removeEventListener(ev, alInteractuar));
}

eventosInteraccion.forEach(ev => window.addEventListener(ev, alInteractuar));

// se observa el slider (figure de 100vh), no la sección completa
const observadorMusica = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        sliderVisible = entrada.isIntersecting;
        if (entrada.isIntersecting) iniciarMusica();
    });
}, { threshold: 0.3 }); // suena cuando se ve el 30% del slider

observadorMusica.observe(figureNosotros);  






//BEBIDAS=========================================================================================================


    (() => {
    const flecha_izquierda_bebidas = document.getElementById("flecha-izquierda-bebidas");
    const flecha_derecha_bebidas = document.getElementById("flecha-derecha-bebidas");

    const figureBebidas = document.querySelector(".menu-bebidas figure");
    const imagenesBebidas = document.querySelectorAll(".menu-bebidas figure img");

    const gapBebidas = 15;
    let desplazamientoBebidas = 0;

    function anchoImagenBebidas() {
        // se calcula al momento, así funciona aunque las imágenes carguen tarde
        return imagenesBebidas[0].offsetWidth + gapBebidas;
    }

    function maxDesplazamientoBebidas() {
        const total = imagenesBebidas.length * anchoImagenBebidas() - gapBebidas;
        return Math.max(0, total - figureBebidas.offsetWidth);
    }

    function moverBebidas() {
        imagenesBebidas.forEach((img) => {
            img.style.transform = `translateX(-${desplazamientoBebidas}px)`;
        });
    }

    flecha_derecha_bebidas.addEventListener("click", () => {
        const max = maxDesplazamientoBebidas();

        if (desplazamientoBebidas >= max) {
            desplazamientoBebidas = 0; // vuelve al inicio
        } else {
            desplazamientoBebidas = Math.min(desplazamientoBebidas + anchoImagenBebidas(), max);
        }
        moverBebidas();
    });

    flecha_izquierda_bebidas.addEventListener("click", () => {
        const max = maxDesplazamientoBebidas();

        if (desplazamientoBebidas <= 0) {
            desplazamientoBebidas = max; // salta al final
        } else {
            desplazamientoBebidas = Math.max(desplazamientoBebidas - anchoImagenBebidas(), 0);
        }
        moverBebidas();
    });

    window.addEventListener("resize", () => {
        desplazamientoBebidas = Math.min(desplazamientoBebidas, maxDesplazamientoBebidas());
        moverBebidas();
    });
})();


const bebidas = [
    {
        nombre: "Agua sin gas",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/agua.webp" : "https://glistening-dasik-9fab98.netlify.app/img/agua.webp"),
        precio: 1500,
        descripcion: "Agua mineral natural sin gas, bien fría. Ideal para acompañar cualquier pizza."
    },
    {
        nombre: "Campari",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/campari.webp" : "https://glistening-dasik-9fab98.netlify.app/img/campari.webp"),
        precio: 3500,
        descripcion: "Clásico aperitivo italiano de sabor intenso y amargo, servido con hielo y rodaja de naranja."
    },
    {
        nombre: "Cerveza",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/cerveza-300x194.jpg" : "https://glistening-dasik-9fab98.netlify.app/img/cerveza-300x194.jpg"),
        precio: 3000,
        descripcion: "Cerveza bien helada, refrescante y de espuma cremosa. La compañera perfecta de la pizza."
    },
    {
        nombre: "Fernet",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/fernet.webp" : "https://glistening-dasik-9fab98.netlify.app/img/fernet.webp"),
        precio: 3500,
        descripcion: "El trago argentino por excelencia: Fernet con cola y mucho hielo, bien servido."
    },
    {
        nombre: "Gancia",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/gancia.jpg" : "https://glistening-dasik-9fab98.netlify.app/img/gancia.jpg"),
        precio: 3200,
        descripcion: "Aperitivo dulce y aromático, servido con hielo y un toque de limón o soda."
    },
    {
        nombre: "Latas",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/latas.webp" : "https://glistening-dasik-9fab98.netlify.app/img/latas.webp"),
        precio: 2000,
        descripcion: "Latas de gaseosa a elección"
    },
    {
        nombre: "Botellas de 600",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/marca-de-bebidas-en-argentina.webp" : "https://glistening-dasik-9fab98.netlify.app/img/marca-de-bebidas-en-argentina.webp"),
        precio: 2500,
        descripcion: "Botellas de 600 ml de cualquier marca"
    },
    {
        nombre: "Vinos",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/vinos.jpg" : "https://glistening-dasik-9fab98.netlify.app/img/vinos.jpg"),
        precio: 5500,
        descripcion: "Selección de vinos tintos y blancos para maridar con tu pizza. Consultá las variedades disponibles."
    },
    {
        nombre: "Tragos",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/tragos.webp" : "https://glistening-dasik-9fab98.netlify.app/img/tragos.webp"),
        precio: 4500,
        descripcion: "Tragos de autor y clásicos de coctelería, preparados al momento con ingredientes frescos."
    },
    {
        nombre: "Vaso corto",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/trago vaso corto.webp" : "https://glistening-dasik-9fab98.netlify.app/img/trago vaso corto.webp"),
        precio: 4000,
        descripcion: "Trago servido en vaso corto, directo y con hielo. Ideal para disfrutar despacio."
    },
    {
        nombre: "Bebidas blancas",
        url: (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "http://127.0.0.1:5500/img/poznan-poland-july-27-2016worldwide-260nw-461772286.webp" : "https://glistening-dasik-9fab98.netlify.app/img/poznan-poland-july-27-2016worldwide-260nw-461772286.webp"),
        precio: 4200,
        descripcion: "Whisky, vodka, ron y gin para tomar solos, con hielo o con tu mezcla favorita."
    }
];


// SLIDER VENTAS BEBIDAS

(() => {
    const overlayBebida = document.querySelector(".container-info-bebidas");
    const imagenesBebidasClick = document.querySelectorAll(".menu-bebidas figure img");

    // compara ignorando espacios codificados (%20) en las URLs
    const mismaUrl = (a, b) => decodeURI(a) === decodeURI(b);

    imagenesBebidasClick.forEach(img => {
        img.addEventListener("click", (e) => {
            const bebida = bebidas.find(b => mismaUrl(b.url, e.target.src));

            if (bebida) {
                overlayBebida.classList.add("activo");

                // ¿ya está en el overlay?
                const existente = overlayBebida.querySelector(
                    `.overlay-flex-ventas[data-nombre="${bebida.nombre}"]`
                );

                if (existente) {
                    existente.scrollIntoView({ behavior: "smooth", block: "center" });

                    existente.classList.remove("resaltado");
                    void existente.offsetWidth;   // reinicia la animación
                    existente.classList.add("resaltado");
                    return;
                }

                overlayBebida.insertAdjacentHTML("beforeend", `
                    <div class="overlay-flex-ventas item-nuevo" data-nombre="${bebida.nombre}">

                        <button type="button" class="btn-quitar" aria-label="Quitar">
                            <i data-lucide="x"></i>
                        </button>

                        <figure>
                            <img src="${bebida.url}" alt="">
                        </figure>

                        <div class="overlay-centrado">
                            <h2 class="overlay-h2">${bebida.nombre}</h2>
                            <p class="overlay-p">${bebida.descripcion}</p>
                            <p>Precio:<span> $${bebida.precio.toFixed()}</span></p>
                            <button type="button">Pedir</button>
                        </div>
                    </div>
                `);

                // dibuja el icono de la X nueva
                lucide.createIcons();

                const ultimo = overlayBebida.lastElementChild;
                const imgNueva = ultimo.querySelector("img");

                const irAlFinal = () => {
                    ultimo.scrollIntoView({ behavior: "smooth", block: "end" });
                };

                if (imgNueva.complete) {
                    irAlFinal();
                } else {
                    imgNueva.addEventListener("load", irAlFinal, { once: true });
                }
            }
        });
    });

    overlayBebida.addEventListener("click", (e) => {

        // cerrar todo el overlay
        if (e.target.closest(".btn-cerrar")) {
            overlayBebida.classList.remove("activo");
            return;
        }

        // quitar una bebida con efecto de opacidad
        const botonQuitar = e.target.closest(".btn-quitar");

        if (botonQuitar) {
            const tarjeta = botonQuitar.closest(".overlay-flex-ventas");

            // se quitan las animaciones de entrada para que no pisen la de salida
            tarjeta.classList.remove("item-nuevo", "resaltado");
            tarjeta.classList.add("saliendo");

            tarjeta.addEventListener("animationend", () => {
                tarjeta.remove();

                // si no quedan bebidas, cierra el overlay
                if (!overlayBebida.querySelector(".overlay-flex-ventas")) {
                    overlayBebida.classList.remove("activo");
                }
            }, { once: true });
        }
    });
})();  



// ===== MENÚ HAMBURGUESA =====
(() => {
    const btn  = document.querySelector('.hamburguesa');
    const menu = document.querySelector('nav .ul');
    if (!btn || !menu) return;

    const movil = window.matchMedia('(max-width: 768px)');

    const abrir = () => {
        menu.classList.add('abierto');
        btn.classList.add('abierto');
        document.body.classList.add('menu-abierto');
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', 'Cerrar menú');
    };

    const cerrar = () => {
        menu.classList.remove('abierto');
        btn.classList.remove('abierto');
        document.body.classList.remove('menu-abierto');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Abrir menú');
    };

    // abrir / cerrar con el botón
    btn.addEventListener('click', () => {
        menu.classList.contains('abierto') ? cerrar() : abrir();
    });

    // cerrar al tocar un enlace
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', cerrar));

    // cerrar al tocar fuera del panel (el fondo oscuro)
    document.addEventListener('click', (e) => {
        if (!menu.classList.contains('abierto')) return;
        if (menu.contains(e.target) || btn.contains(e.target)) return;
        cerrar();
    });

    // cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cerrar();
    });

    // cerrar solo al hacer scroll hacia abajo (solo en móvil)
    let ultimoScroll = window.scrollY;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (movil.matches && menu.classList.contains('abierto') && y > ultimoScroll + 8) {
            cerrar();
        }
        ultimoScroll = y;
    }, { passive: true });

    // si se agranda la pantalla a escritorio, deja todo limpio
    movil.addEventListener('change', (e) => {
        if (!e.matches) cerrar();
    });
})();


