import './tailwindcss.css';
import personajesJSON from './personajes.json'


//menu desplegable
const menuDesplegable = document.querySelector("#menuDesplegable") as Element;
const aparecemenudesplegable = document.querySelector("#barranav") as Element;
menuDesplegable?.addEventListener("click", () => {
    aparecemenudesplegable.classList.toggle("barranav");
})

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

//mini carrusel automatico
if (document.querySelector(".carruselAutomatico")) {
    const carruselEnIndex = document.querySelector(".carruselAutomatico.index");
    const ulCarruselPersonajes = document.querySelector(".carruselPersonajes>ul") as HTMLElement;
    const ulCarruselPersonajes2 = document.querySelector(".carruselPersonajes>.s2nd") as HTMLElement;
    function addImgs(ul?: number) {
        function addImg(sec2?: boolean) {
            personajesJSON.forEach((personaje) => {
                const linkImgPersonaje = personaje.Img as string;
                const idDePersonaje = personaje.Id as string;
                const NombreDePersonaje = personaje.Nombre as string;
                const linkDePersonaje = personaje.Link as string;
                const contDeLi = document.createElement("div") as HTMLDivElement;
                const liDeImg = document.createElement("li") as HTMLLIElement;
                const imgPersonaje = document.createElement("img") as HTMLImageElement;
                const enlaceAId = document.createElement("a") as HTMLAnchorElement;
                const nombreDeImg = document.createElement("h3") as HTMLHeadingElement;
                if (carruselEnIndex) {
                    contDeLi.classList.add("hover:scale-150")
                    liDeImg.classList.add("hover:border-4", "hover:border-green-300/60", "hover:drop-shadow-2xl", "hover:drop-shadow-green-800", "rounded-full", "bg-black", "overflow-hidden", "duration-250", "transition-transform");
                    nombreDeImg.textContent = NombreDePersonaje;
                    nombreDeImg.classList.add("size-max", "absolute", "-bottom-6")
                    enlaceAId.href = `/MiPagVocaloid/html/personajes/${NombreDePersonaje}/${linkDePersonaje}.html`;
                    contDeLi.appendChild(nombreDeImg)
                } else {
                    enlaceAId.href = `#${idDePersonaje}`;
                }
                contDeLi.classList.add("aspect-square", "ml-4", "flex", "flex-col", "items-center")
                liDeImg.classList.add("relative", "flex", "justify-center", "size-full");
                enlaceAId.classList.add("inset-0", "absolute");
                imgPersonaje.classList.add("h-fit", "object-cover", "object-center");
                imgPersonaje.src = `/MiPagVocaloid/img/${linkImgPersonaje}`;
                liDeImg.appendChild(enlaceAId);
                liDeImg.appendChild(imgPersonaje);
                contDeLi.prepend(liDeImg)
                if (sec2 === true) {
                    if (carruselEnIndex) {
                        ulCarruselPersonajes2?.appendChild(contDeLi);
                    } else {
                        ulCarruselPersonajes2?.appendChild(liDeImg);
                    }
                } else {
                    if (carruselEnIndex) {
                        ulCarruselPersonajes.appendChild(contDeLi);
                    } else {
                        ulCarruselPersonajes.appendChild(liDeImg);
                    }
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

//Hero
if (document.querySelector(".Hero")) {
    const hero = document.querySelector(".Hero") as HTMLElement;
    const contLucesVertical = hero.querySelector(".contLucesVerticales") as HTMLElement;
    const wContLucesVerticales = contLucesVertical.clientWidth - 32;
    const wLuzVertical = 48;
    const cantLucesVerticales = Math.floor(wContLucesVerticales / wLuzVertical);
    //luces verticales
    for (let i = 0; i < cantLucesVerticales; i++) {
        function addLucesitasVerticales() {
            const luzVertical = document.createElement("div") as HTMLDivElement;
            contLucesVertical.appendChild(luzVertical);
        }
        addLucesitasVerticales()
    }
    function lucesVerticalesOn() {
        const lucesVerticales = contLucesVertical.querySelectorAll<HTMLDivElement>("div");
        for (let i = 0; i < lucesVerticales.length; i++) {
            const luz = lucesVerticales[i];
            luz.classList.add(`cambioAltura${i < 5 ? i : i % 5}`, `delay-${i * 5}`);
        }
    }
    document.addEventListener("DOMContentLoaded", lucesVerticalesOn)
}