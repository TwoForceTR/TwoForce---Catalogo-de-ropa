// Base de datos de productos (Lista)
const productos = [
    { id: 1, nombre: "Gymshark Manga larga", genero: "Hombre", categoria: "Playeras", tallas: ["UNITALLA"],precio: 300, imagenes: ["hombre/01-1.jpeg", "hombre/01-2.jpeg"] },
    { id: 2, nombre: "Gymshark Manga larga varios colores", genero: "Hombre", categoria: "Playeras", tallas: ["UNITALLA"],precio: 300, imagenes: ["hombre/02-1.jpeg"] },
    { id: 3, nombre: "Pantalon YoungLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/03-1.jpeg", "hombre/03-2.jpeg"] },
    { id: 4, nombre: "Pantalon YounLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/04-1.jpeg"] },
    { id: 5, nombre: "Pantalon YounLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/05-1.jpeg"] },
    { id: 6, nombre: "Pantalon YounLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/06-1.jpeg"] },
    { id: 7, nombre: "Pantalon YounLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/07-1.jpeg"] },
    { id: 8, nombre: "Pantalon YounLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/08-1.jpeg"] },
    { id: 9, nombre: "Pantalon YounLA", genero: "Hombre", categoria: "Pantalones", tallas: ["UNITALLA"],precio: 350, imagenes: ["hombre/09-1.jpeg"] },
    { id: 10, nombre: "Conjuto falda y top", genero: "Mujer", categoria: "Conjunto", tallas: ["CH", "M", "G"],precio: 450, imagenes: ["mujer/10-1.jpeg", "mujer/10-2.jpeg"] },
    { id: 11, nombre: "Conjuto falda y top", genero: "Mujer", categoria: "Conjunto", tallas: ["CH", "M", "G"],precio: 450, imagenes: ["mujer/11-1.jpeg","mujer/11-2.jpeg"] },
    { id: 12, nombre: "Conjuto falda y top", genero: "Mujer", categoria: "Conjunto", tallas: ["CH", "M", "G"],precio: 450, imagenes: ["mujer/12-1.jpeg"] },
    { id: 13, nombre: "Conjuto falda y top", genero: "Mujer", categoria: "Conjunto", tallas: ["CH", "M", "G"],precio: 450, imagenes: ["mujer/13-1.jpeg"] },
    { id: 14, nombre: "Pantalon deportivo", genero: "Mujer", categoria: "Pantalones", tallas: ["UNITALLA"], precio: 300, imagenes: ["mujer/14-1.jpeg"] },
    { id: 15, nombre: "Pantalon deportivo", genero: "Mujer", categoria: "Pantalones", tallas: ["UNITALLA"], precio: 300, imagenes: ["mujer/15-1.jpeg"] },
    { id: 16, nombre: "Pantalon deportivo", genero: "Mujer", categoria: "Pantalones", tallas: ["UNITALLA"], precio: 300, imagenes: ["mujer/16-1.jpeg"] },
    { id: 17, nombre: "Pantalon deportivo", genero: "Mujer", categoria: "Pantalones", tallas: ["UNITALLA"], precio: 300, imagenes: ["mujer/17-1.jpeg"] },
    { id: 18, nombre: "Chamarra deportivo", genero: "Mujer", categoria: "Chamarra", tallas: ["UNITALLA"],precio: 450, imagenes: ["mujer/18-1.jpeg"] },
    { id: 19, nombre: "Chamarra deportivo", genero: "Mujer", categoria: "Chamarra", tallas: ["UNITALLA"],precio: 450, imagenes: ["mujer/19-1.jpeg"] },
    { id: 20, nombre: "Chamarra deportivo", genero: "Mujer", categoria: "Chamarra", tallas: ["UNITALLA"],precio: 450, imagenes: ["mujer/20-1.jpeg"] },
    { id: 21, nombre: "Conjunto Adidas", genero: "Mujer", categoria: "Conjunto", tallas: ["UNITALLA"],precio: 500, imagenes: ["mujer/21-1.jpeg"] },
    { id: 22, nombre: "Conjunto Alo", genero: "Mujer", categoria: "Conjunto", tallas: ["UNITALLA"],precio: 500, imagenes: ["mujer/22-1.jpeg"] },
    { id: 23, nombre: "Chamarra Alo", genero: "Mujer", categoria: "Chamarra", tallas: ["UNITALLA"],precio: 300, imagenes: ["mujer/23-1.jpeg"] },
    { id: 24, nombre: "Chamarra Alo", genero: "Mujer", categoria: "Chamarra", tallas: ["UNITALLA"],precio: 300, imagenes: ["mujer/24-1.jpeg"] }
];  

function filterByGender(genero) {
    const homeView = document.getElementById('home-view');
    const catalogView = document.getElementById('catalog-view');
    const header = document.getElementById('main-header');
    const wrapper = document.getElementById('sections-wrapper');
    const footer = document.querySelector('footer');
    header.className = (genero === 'Hombre') ? 'header-male' : 'header-female';
    
    footer.className = (genero === 'Hombre') ? 'footer-male' : 'footer-female';
    homeView.classList.add('hidden');
    catalogView.classList.remove('hidden');
    document.getElementById('catalog-title').innerText = genero;

    const filtrados = productos.filter(p => p.genero === genero);
    const categorias = [...new Set(filtrados.map(p => p.categoria))];
    const genderClass = (genero === 'Hombre') ? 'male' : 'female';

    wrapper.innerHTML = ""; 
    categorias.forEach(cat => {
        const section = document.createElement('div');
        section.className = `category-section ${genderClass}`;
        section.innerHTML = `<h3 class="cat-name">${cat}</h3><hr>`;
        
        const grid = document.createElement('div');
        grid.className = 'products-grid';

        // Busca esta parte en tu script.js y cámbiala por esto:
        filtrados.filter(p => p.categoria === cat).forEach(prod => {
    // Definimos qué imagen mostrar y qué pasar al modal
            const listaImagenes = prod.imagenes || [prod.img]; // Si no hay imagenes, usa img en un array
            const principal = listaImagenes[0] || 'placeholder.png'; // Imagen por defecto si no hay nada

            grid.innerHTML += `
                <div class="product-card">
                    <img class="product-img" src="${principal}" alt="${prod.nombre}" onclick="openModal('${listaImagenes.join(',')}')">
                    
                    <h4>${prod.nombre}</h4>
                    <p class="tallas">Tallas: ${prod.tallas.join(', ')}</p>
                    <p class="precio">Precio: $${prod.precio}</p>
                    
                    <button class="btn-details" onclick="openModal('${listaImagenes.join(',')}')">Detalles</button>
                </div>
        `;
        });

        section.appendChild(grid);
        wrapper.appendChild(section);
    });
}

function showHome() {
    document.getElementById('home-view').classList.remove('hidden');
    document.getElementById('catalog-view').classList.add('hidden');
    document.getElementById('main-header').className = '';
    const footer = document.querySelector('footer');
    footer.className = 'footer';
}
function openModal(imgStrings) {
    const modal = document.getElementById("image-modal");
    const container = document.getElementById("modal-container");
    const imagenes = imgStrings.split(',');
    
    modal.classList.remove("hidden");
    container.innerHTML = ""; // Limpiar imágenes anteriores

    imagenes.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.style.height = "60vh";
        img.style.maxWidth = imagenes.length > 1 ? "45%" : "80%";
        img.style.borderRadius = "10px";
        img.className = "modal-img-card";
        container.appendChild(img);
    });
}

document.getElementById("close-modal").addEventListener("click", function() {
    document.getElementById("image-modal").classList.add("hidden");
});

// Cerrar si dan clic fuera de la imagen
document.getElementById("image-modal").addEventListener("click", function(e) {
    if (e.target.id === "image-modal") {
        this.classList.add("hidden");
    }
});
