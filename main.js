// main.js - Noticias Tech & Ciencia (API Key directa)

const API_KEY = "ec23adce1d3b4a04be36682a7c43991f";   // ←←← REEMPLAZA ESTO CON TU CLAVE REAL

const newsContainer = document.getElementById('newsContainer');
const downloadBtn = document.getElementById('downloadBtn');

let allNews = [];

// Verificar si la API Key está configurada
if (!API_KEY || API_KEY === "PEGA_AQUÍ_TU_API_KEY_REAL") {
    alert("⚠️ Debes reemplazar 'PEGA_AQUÍ_TU_API_KEY_REAL' con tu clave real de NewsAPI.org");
}

// Cargar noticias
async function loadNews() {
    if (!API_KEY || API_KEY.length < 10) {
        newsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <h3 class="text-danger">❌ API Key no configurada</h3>
                <p class="text-light">Reemplaza la API Key en el archivo main.js</p>
            </div>`;
        return;
    }

    const url = `https://newsapi.org/v2/everything?q=tecnología OR ciencia OR technology OR science&language=es&sortBy=publishedAt&pageSize=20&apiKey=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.status !== "ok") {
            throw new Error(data.message || "Error desconocido");
        }

        allNews = data.articles;
        renderCards(allNews);

    } catch (error) {
        console.error("Error:", error);
        newsContainer.innerHTML = `
            <div class="col-12 text-center py-5 text-danger">
                Error al cargar las noticias.<br>
                Verifica tu conexión y que la API Key sea correcta.
            </div>`;
    }
}

// Renderizar tarjetas con diseño solicitado
function renderCards(articles) {
    newsContainer.innerHTML = '';

    articles.forEach(article => {
        const date = new Date(article.publishedAt).toLocaleDateString('es-ES', {
            day: 'numeric', month: 'long', year: 'numeric'
        });

        const imageSrc = article.urlToImage 
            ? article.urlToImage 
            : 'https://picsum.photos/id/1015/600/400';   // Imagen default

        const cardHTML = `
            <div class="col-lg-4 col-md-6">
                <div class="card h-100">
                    <img src="${imageSrc}" class="card-img-top" alt="${article.title}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${article.title}</h5>
                        
                        <div class="text-source mb-2">
                            <i class="fas fa-newspaper"></i> ${article.source.name} 
                            <span class="ms-3"><i class="fas fa-calendar"></i> ${date}</span>
                        </div>

                        <p class="card-text flex-grow-1 text-light">
                            ${article.description ? article.description.substring(0, 160) + '...' : 'Sin descripción disponible.'}
                        </p>
                        
                        <a href="${article.url}" target="_blank" class="btn btn-link mt-auto">
                            Leer noticia completa <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
        newsContainer.innerHTML += cardHTML;
    });
}

// Descargar Top 10 en formato profesional (.txt)
downloadBtn.addEventListener('click', () => {
    if (allNews.length === 0) {
        alert("Primero deben cargarse las noticias.");
        return;
    }

    let content = `TOP 10 NOTICIAS DE TECNOLOGÍA Y CIENCIA\n`;
    content += `Generado el: ${new Date().toLocaleString('es-ES')}\n`;
    content += `══════════════════════════════════════════════════════\n\n`;

    allNews.slice(0, 10).forEach((article, index) => {
        const date = new Date(article.publishedAt).toLocaleDateString('es-ES');
        
        content += `${index + 1}. ${article.title}\n`;
        content += `Fuente: ${article.source.name} | ${date}\n\n`;
        
        content += `Contexto:\n`;
        content += `Esta noticia aborda uno de los temas más relevantes en el ámbito de la tecnología y la ciencia actual.\n\n`;
        
        content += `Características más relevantes:\n`;
        content += `${article.description || "Los detalles completos se encuentran disponibles en el enlace original de la fuente."}\n\n`;
        
        content += `Enlace completo: ${article.url}\n`;
        content += `──────────────────────────────────────────────────────\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Top10_Noticias_Tecnologia_Ciencia.txt';
    link.click();

    alert("✅ Archivo Top10_Noticias_Tecnologia_Ciencia.txt descargado correctamente.");
});

// Iniciar la aplicación
window.addEventListener('load', loadNews);