import './tailwindcss.css';
import artistasJSON from './artistas.json'
import personajesJSON from './personajes.json'


interface ARTISTA {
    nombre:string
    img:string
    paginaCanciones:string
    cancionesMaretu:string
    carpetaDeCanciones:string
    cancionesdemaretu:string
    canciones: string[]
}

//menu desplegable
const menuDesplegable = document.querySelector("#menuDesplegable") as Element;
const aparecemenudesplegable = document.querySelector("#barranav") as Element;
menuDesplegable?.addEventListener("click", () => {
    aparecemenudesplegable.classList.toggle("barranav");
})

//pagina actual
const pagActual = window.location.pathname.split("/").pop() as string;

//indice
const indice = document.querySelector(".indice");
if (indice) {
    const tituloIndice = indice.querySelector(".tituloIndice") as Element;
    const ulindice = indice.querySelector(".ulindice") as Element;
    tituloIndice.addEventListener('click', () => {
        indice.classList.toggle('indiceAbierto');
        ulindice.classList.toggle('visible');
    });
}

//banner
const bannerGeneral = document.querySelector(".bannerGeneral");
if (bannerGeneral) {
    const banner = bannerGeneral.querySelector(".banner") as Element;
    const modalBanner = bannerGeneral.querySelector(".modalBannerCompleto") as Element;
    const cierraBanner = bannerGeneral.querySelector(".cierraBannerCompleto") as Element;
    banner.addEventListener('click', () => {
        modalBanner.classList.add("bannerCompletoAbierto");
    });
    cierraBanner.addEventListener('click', (e) => {
        e.preventDefault();
        modalBanner.classList.remove("bannerCompletoAbierto");
    });
}

//flechasNavArtist en canciones de artistas
const arrowAnterior: Element = document.querySelector(".anterior") as Element;
const arrowSiguiente: Element = document.querySelector(".siguiente") as Element;
arrowAnterior?.addEventListener("click", () => {
    cambioArrow(-1)
})
arrowSiguiente?.addEventListener("click", () => {
    cambioArrow(1)
})
function cambioArrow(direccion: number) {
    const artistas = artistasJSON[0]['enArtistas'] as ARTISTA[];
    for (const artista of artistas) {
        const canciones = artista.canciones as string[];
        const cancionActual = canciones.indexOf(pagActual) as number;
        if (cancionActual !== -1) {
            const cambiaCancion: number = (cancionActual + direccion + canciones.length) % canciones.length;
            location.href = canciones[cambiaCancion] as string;
            break
        }
    }
}

//carrusel de index
if (document.querySelector(".carruselDeTarjetas")) {
    const arrowLIndex: HTMLDivElement = document.querySelector(".arrowIndexL") as HTMLDivElement;
    const arrowRIndex: Element = document.querySelector(".arrowIndexR") as HTMLDivElement;
    const tarjetasDelCarrusel: HTMLDivElement = document.querySelector(".tarjetasDelCarrusel") as HTMLDivElement;
    const tarjeta: HTMLElement = document.querySelector(".tarjeta") as HTMLElement;
    const dots: NodeListOf<HTMLDivElement> = document.querySelectorAll(".dot") as NodeListOf<HTMLDivElement>;
    arrowLIndex?.addEventListener("click", () => {
        giraCarrusel(-1);
    })
    arrowRIndex?.addEventListener("click", () => {
        giraCarrusel(1);
    })

    function giraCarrusel(direccion: number) {
        const maxWCarrusel = tarjetasDelCarrusel.scrollWidth - tarjeta.scrollWidth;
        const anchoTarjeta: number = tarjeta.clientWidth;
        let cambioDeTarjeta = tarjetasDelCarrusel.scrollLeft + direccion * anchoTarjeta;

        if (cambioDeTarjeta > maxWCarrusel + 5) cambioDeTarjeta = 0;
        if (cambioDeTarjeta < -5) cambioDeTarjeta = maxWCarrusel;

        tarjetasDelCarrusel.scrollTo({ left: cambioDeTarjeta, behavior: "smooth" });
    }

    function actualizarDots() {
        const anchoTarjeta: number = tarjeta.clientWidth;
        const dotActivo = Math.round(tarjetasDelCarrusel.scrollLeft / anchoTarjeta);

        dots.forEach((dot, i) => {
            dot.classList.toggle("activa", i === dotActivo);
        });
    }

    tarjetasDelCarrusel?.addEventListener("scroll", actualizarDots, { passive: true });
    actualizarDots();
}

//filtrado de personajes
if (document.querySelector(".buscadorFiltro")) {
    const sintetizadorDeVoz = document.querySelector("#sintetizadorDeVoz") as HTMLSelectElement;
    addOptsSelect()
    const celdaPersonajes = document.querySelectorAll<HTMLElement>(".celdaPersonaje");
    const listaDeSugerencias = document.querySelector(".listaDeSugerencias") as HTMLUListElement;
    addSugerencias()
    const sugerencias = document.querySelectorAll<HTMLElement>(".listaDeSugerencias>li");
    const searchInput = document.querySelector("#barraBusqueda") as HTMLInputElement;
    const btnInputSearch = document.querySelector(".btnInputSearch") as HTMLButtonElement;

    function addOptsSelect() {
        let categoriasDePersonajes: string[] = [];
        personajesJSON.forEach((personaje) => {
            const categoriaActual = personaje.Categoria;
            if (!categoriasDePersonajes.includes(categoriaActual)) {
                categoriasDePersonajes.push(categoriaActual);
            };
        })
        categoriasDePersonajes.forEach((categoria) => {
            const elementoOptDeSelect = document.createElement("option");
            elementoOptDeSelect.value = categoria;
            elementoOptDeSelect.textContent = categoria
            sintetizadorDeVoz.appendChild(elementoOptDeSelect);
        })
    }

    function addSugerencias() {
        celdaPersonajes.forEach((celda) => {
            const elementoLiDeSugereria = document.createElement("li");
            elementoLiDeSugereria.classList.add("hover:bg-zinc-400", "cursor-pointer")
            const nombre = celda.querySelector("h2")?.textContent.toLowerCase().trim() as string;
            elementoLiDeSugereria.textContent = nombre.charAt(0).toUpperCase() + nombre.slice(1)
            listaDeSugerencias.appendChild(elementoLiDeSugereria)
        })
    }

    function aplicarFiltros() {
        const categoria: string = sintetizadorDeVoz.value;
        const busqueda: string = searchInput.value.trim().toLowerCase();

        celdaPersonajes.forEach((celda) => {
            const coincideCategoria: boolean = categoria === "" || celda.classList.contains(categoria);
            const nombre = celda.querySelector("h2")?.textContent.toLowerCase() as string;
            const coincideBusqueda = busqueda === "" || nombre.includes(busqueda);
            celda.classList.toggle("hidden", !coincideCategoria || !coincideBusqueda);
        })
    }
    //filtrador / select 
    sintetizadorDeVoz.addEventListener("change", aplicarFiltros);

    //filtrador / barraDeBusqueda / enterFiltro
    searchInput.addEventListener("input", () => {
        const busqueda = searchInput.value.trim().toLowerCase();
        sugerencias.forEach((sugerencia) => {
            const txtCoincide = busqueda !== "" && sugerencia.textContent.trim().toLowerCase().includes(busqueda);
            sugerencia.classList.toggle("hidden", !txtCoincide)
            sugerencia.tabIndex = txtCoincide ? 0 : -1;
        })
    })
    searchInput.addEventListener("keydown", (enter) => {
        if (enter.key === "Enter") {
            aplicarFiltros()
        }
    });
    //filtrador / barraDeBusqueda / btnFiltro
    btnInputSearch.addEventListener("click", () => {
        aplicarFiltros()
    })

    //filtrador / barraDeBusqueda / sugerencias
    sugerencias.forEach((sugerencia) => {
        function enterFiltroSugerencias() {
            searchInput.value = sugerencia.textContent;
            aplicarFiltros();
        }
        sugerencia.addEventListener("mousedown", () => {
            enterFiltroSugerencias();
        })
        sugerencia.addEventListener("keydown", (enter) => {
            if (enter.key === "Enter") {
                enterFiltroSugerencias();
            }
        });
    })
}

//carrusel automatico
if (document.querySelector(".carruselAutomatico")) {
    const imgs = document.querySelectorAll<HTMLImageElement>(".celdaPersonaje>picture>img");
    const ulCarruselPersonajes = document.querySelector(".carruselPersonajes>ul") as HTMLElement;
    const ulCarruselPersonajes2 = document.querySelector(".carruselPersonajes>.s2nd")
    function addImgs(ul?: number) {
        function addImg(sec2?: boolean) {
            imgs.forEach((img) => {
                const idDePersonaje = img.parentElement?.parentElement?.id;
                const liDeImg = document.createElement("li") as HTMLLIElement;
                const linkimg = img.src.split("/").pop();
                const imgPersonaje = document.createElement("img") as HTMLImageElement;
                const enlaceAId = document.createElement("a");
                enlaceAId.href = `#${idDePersonaje}`;
                liDeImg.classList.add("relative")
                enlaceAId.classList.add("inset-0", "absolute");
                imgPersonaje.src = `/MiPagVocaloid/img/${linkimg}`;
                liDeImg.appendChild(imgPersonaje)
                liDeImg.appendChild(enlaceAId)
                if (sec2 === true) {
                    ulCarruselPersonajes2?.appendChild(liDeImg)
                } else {
                    ulCarruselPersonajes.appendChild(liDeImg)
                }
            })
        }
        if (ul === 0) {
            addImg(true)
        } else {
            addImg();
        }
    }
    addImgs();
    addImgs(0)
}
