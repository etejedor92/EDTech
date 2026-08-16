const CONFIG = {
  // REEMPLAZA este número por tu WhatsApp, incluyendo código de país y SIN "+".
  // Ejemplo Chile: 56912345678
  whatsappNumber: "56948165253",

  currency: "CLP",
  locale: "es-CL"
};

const products = [
  {
  id: 1,
  name: "Smartwatch GT6",
  category: "Relojes",
  price: 24990,

  images: [
    "Images/SW-gt6.jpg",
    "Images/SW-gt6.7.jpg",
    "Images/SW-gt6.6.jpg",
    "Images/SW-gt6.5.jpg",
    "Images/SW-gt6.4.jpg",
    "Images/SW-gt6.2.jpg",
    "Images/SW-gt6.1.jpg"
  ],

  badge: "Popular",

  description:
    "SmartWatch GT6 con monitoreo de salud, llamadas, notificaciones y diseño deportivo.",

  details: `
    FUNCIONES:
    • Medición de presión arterial
    • Monitoreo de actividad
    • Notificaciones de WhatsApp
    • Notificaciones de correo electrónico
    • Notificaciones de llamadas
    • Funciones deportivas
    • Diseño deportivo
    • Colores: Azul

    CONECTIVIDAD:
    • Compatible con smartphones
    • Sincronización mediante Bluetooth
  `
},
  {
  id: 2,
  name: "Smartwatch Fit 5",
  category: "Relojes",
  price: 23990,
  images: [
    "Images/SwFit5.jpg",
    "Images/SwFit5.1.jpg",
    "Images/SwFit5.3.jpg"
    
  ],
  
  badge: "Nuevo",

  description:
    "Smartwatch Fit5 con monitoreo de salud, notificaciones, resistencia IP67 y carga magnética.",

  details: `
    • Resistencia al agua IP67
    • Monitoreo de ritmo cardíaco
    • Seguimiento del sueño
    • Notificaciones de WhatsApp, Facebook e Instagram
    • Notificaciones de llamadas
    • Batería eficiente
    • Carga magnética
    • Colores: Negro, Rosado, Blanco y Verde
  `
  },
  {
  id: 3,
  name: "Smartwatch Fit 4",
  category: "Relojes",
  price: 17990,
  images: [
    "Images/SwFit4.jpg",
    "Images/SwFit4.1.jpg",
    "Images/SwFit4.2.jpg",
    "Images/SwFit4.4.jpg",
    "Images/SwFit4.5.jpg"
    
  ],
  badge: "Nuevo",

  description:
    "Smartwatch Fit4 con monitoreo de salud, notificaciones y carga magnética.",

  details: `
    • Resistencia al agua IP67
    • Monitoreo de ritmo cardíaco
    • Seguimiento del sueño
    • Notificaciones de WhatsApp, Facebook e Instagram
    • Notificaciones de llamadas
    • Batería eficiente
    • Carga magnética
    • Colores: Negro
  `
  },
  {
  id: 4,
  name: "Smartwatch Apple W 11",
  category: "Relojes",
  price: 19990,
  images: [
    "Images/AW11.jpg",
    "Images/AW11.1.jpg",
    "Images/AW11.2.jpg",
    "Images/AW11.3.jpg"
  ],
 badge: "Nuevo",

  description:
    "Smartwatch Apple W 11 con carga magnética.",

  details: `
    • Monitoreo de ritmo cardíaco
    • Seguimiento del sueño
    • Notificaciones de WhatsApp, Facebook e Instagram
    • Notificaciones de llamadas
    • Batería eficiente
    • Carga magnética
    • Colores: Dorado
  `  
},
{
  id: 5,
  name: "SmartWatch S30 - Pack 7 Correas",
  category: "Relojes",
  price: 14990,

  images: [
    "Images/s30.jpg",
    "Images/s302.jpg",
    "Images/s303.jpg"
  ],

  badge: "Pack 7 Correas",

  description:
    "SmartWatch S30 compatible con Android y iOS. Incluye 7 correas intercambiables para combinar tu reloj con diferentes estilos.",

  details: `
    FUNCIONES:
    • Compatible con Android y iOS
    • Medición de ritmo cardíaco
    • Medición de oxígeno en sangre
    • Medición de presión
    • Información del estado del tiempo
    • Control de música
    • Diferentes modos deportivos
    • Permite atender llamadas
    • Permite hablar directamente desde el reloj

    INCLUYE:
    • SmartWatch S30
    • 7 correas intercambiables (modelos mostrados en las fotografías)
  `
},
{
  id: 6,
  name: "Mini parlante Bluetooth",
  category: "Parlantes",
  price: 4990,

  images: [
    "Images/ParlSH309.jpg",
    "Images/ParlaSH309.1.jpg",
    "Images/ParlaSH309.2.jpg"

  ],

  badge: "Nuevo",

  description:
    "Mini parlante Bluetooth y diseño compacto.",

  details: `
    FUNCIONES:
    • Conexión Bluetooth 5.0
    • Potencia 90db.
    • Alcance de 10 mts.
    • Controles de volume y cambio de canciones .
    • Luces led programable. 
    • Carga Usb C.
    • SLOT USB para pendeive.
    • SLOT TF para memorias. 
    • Calidad de sonido. 
    • Varios colores disponibles. 

    INCLUYE:
    • Cable de carga tipo C.
  `
},
{
  id: 7,
  name: "Parlante Bluetooth BJL",
  category: "Parlantes",
  price: 14990,

  images: [
    "Images/Par KTS2310.jpg",
    "Images/kts2310.jpg",
    "Images/kts2310.1.jpg"

  ],

  badge: "Nuevo",

  description:
    "Parlante Bluetooth con calidad de sonido premium y diseño compacto.",

  details: `
    FUNCIONES:
    • Control de volumen (subir/bajar)
    • Control de reproducción (cambiar canciones desde botones)
    • Luces LED programables con múltiples efectos
    • Micrófono integrado para llamadas
    • Batería de larga duración
    • Ranura microSD (TF) compatible con memorias hasta 32GB
    • Puerto USB para pendrives hasta 32GB
    • Carga rápida por USB Tipo-C
    • Calidad de sonido de alta fidelidad
    • Drivers de audio optimizados
    • Potencia de salida clara y envolvente

    INCLUYE:
    • Cable de carga tipo C.
  `
},
{
  id: 8,
  name: "Audifonos 5 Pro",
  category: "Audifonos",
  price: 7990,

  images: [
    "Images/AirPodsPro5.jpg",
    "Images/AirPodsPro5.1.jpg"

  ],

  badge: "Nuevo",

  description:
    "Audifonos inalámbricos con calidad de sonido premium y diseño compacto.",

  details: `
    FUNCIONES:
    • Control de volumen táctil (subir/bajar)
    • Control de reproducción (cambiar canciones desde botones)
    • Micrófono integrado para llamadas
    • Batería de larga duración
    • Puerto de carga tipo lightning
    • Calidad de sonido de alta fidelidad
    • Potencia de salida clara

    INCLUYE:
    • No incluye cable de carga.
  `
},
{
  id: 9,
  name: "Ultrapods Max",
  category: "Audifonos",
  price: 4990,

  images: [
    "Images/UltrapodsMax2.jpg",
    "Images/UltrapodsMax.jpg",
    "Images/UltrapodsMax3.jpg"

  ],

  badge: "Nuevo",

  description:
    "Audifonos inalámbricos con calidad de sonido premium y diseño compacto.",

  details: `
    FUNCIONES:
    • Control de volumen táctil (subir/bajar)
    • Control de reproducción (cambiar canciones desde botones)
    • Micrófono integrado para llamadas
    • Batería de larga duración
    • Distancia efectiva de conexión  15-20 metros
    • Disponible en colores: blanco, negro y rosado
    
    INCLUYE:
    • Cable de carga tipo C
  `
},
{
  id: 10,
  name: "Afeitadora inalámbrica",
  category: "Afeitadoras",
  price: 9990,

  images: [
    "Images/AfeitadoraUSBRec.jpg",
    "Images/AfeitadoraUSBRec1.jpg"

  ],

  badge: "Nuevo",

  description:
    "Afeitadora inalámbrica Clipper con tecnología de corte de precisión y batería de larga duración.",

  details: `
    FUNCIONES:
    • Batería de larga duración
    • Disponible en colores: Dorado, plomo
    
    INCLUYE:
    • Adaptador para carga de bateria
  `
},
];

let activeCategory = "Todos";
let cart = JSON.parse(localStorage.getItem("techEmprendeCart") || "[]");

const productGrid = document.getElementById("productGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const closeCartButton = document.getElementById("closeCartButton");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const clearCartButton = document.getElementById("clearCartButton");
const toast = document.getElementById("toast");
const generalWhatsappButton = document.getElementById("generalWhatsappButton");
const productModal = document.getElementById("productModal");
const productModalBody = document.getElementById("productModalBody");
const productModalClose = document.getElementById("productModalClose");


function formatPrice(value) {
  return new Intl.NumberFormat(CONFIG.locale, {
    style: "currency",
    currency: CONFIG.currency,
    maximumFractionDigits: 0
  }).format(value);
}

function buildFilters() {
  const categories = ["Todos", ...new Set(products.map(product => product.category))];

  categoryFilters.innerHTML = categories.map(category => `
    <button
      class="filter-button ${category === activeCategory ? "active" : ""}"
      data-category="${category}"
    >
      ${category}
    </button>
  `).join("");

  categoryFilters.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      buildFilters();
      renderProducts();
    });
  });
}

const currentImageIndex = {};

function changeImage(productId, direction) {
  const product = products.find(p => p.id === productId);

  if (!product || !product.images || product.images.length <= 1) return;

  if (currentImageIndex[productId] === undefined) {
    currentImageIndex[productId] = 0;
  }

  currentImageIndex[productId] += direction;

  if (currentImageIndex[productId] < 0) {
    currentImageIndex[productId] = product.images.length - 1;
  }

  if (currentImageIndex[productId] >= product.images.length) {
    currentImageIndex[productId] = 0;
  }

  const imageElement = document.getElementById(
    `product-image-${productId}`
  );

  if (imageElement) {
    imageElement.src =
      product.images[currentImageIndex[productId]];
  }
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const categoryMatch =
      activeCategory === "Todos" ||
      product.category === activeCategory;

    const textMatch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    return categoryMatch && textMatch;
  });

  productGrid.innerHTML = filtered.map(product => `
    
    <article class="product-card">

      <div class="product-visual">

        ${product.badge
          ? `<span class="product-badge">${product.badge}</span>`
          : ""
        }

        ${product.images && product.images.length > 1 ? `
          
          <button
            class="gallery-arrow left"
            onclick="changeImage(${product.id}, -1)"
            aria-label="Imagen anterior"
          >
            ‹
          </button>

        ` : ""}

        ${product.images && product.images.length > 0 ? `
          
          <img
            id="product-image-${product.id}"
            src="${product.images[0]}"
            alt="${product.name}"
            class="product-image"
          >

        ` : `
          
          <span class="product-icon">
            ${product.icon || "📦"}
          </span>

        `}

        ${product.images && product.images.length > 1 ? `

          <button
            class="gallery-arrow right"
            onclick="changeImage(${product.id}, 1)"
            aria-label="Imagen siguiente"
          >
            ›
          </button>

        ` : ""}

      </div>


      <div class="product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h3>
          ${product.name}
        </h3>

        <p>
          ${product.description}
        </p>


        <div class="product-bottom">

          <span class="product-price">
            ${formatPrice(product.price)}
          </span>


          <div class="product-actions">

            <button
              class="details-button"
              data-details-id="${product.id}"
            >
              Ver detalles
            </button>


            <button
              class="add-button"
              data-product-id="${product.id}"
              aria-label="Agregar ${product.name} al carrito"
            >
              +
            </button>

          </div>

        </div>

      </div>

    </article>

  `).join("");


  emptyState.classList.toggle(
    "hidden",
    filtered.length > 0
  );


  // BOTONES AGREGAR AL CARRITO

  productGrid
    .querySelectorAll(".add-button")
    .forEach(button => {

      button.addEventListener("click", () => {

        addToCart(
          Number(button.dataset.productId)
        );

      });

    });


  // BOTONES VER DETALLES

  productGrid
    .querySelectorAll(".details-button")
    .forEach(button => {

      button.addEventListener("click", () => {

        openProductDetails(
          Number(button.dataset.detailsId)
        );

      });

    });
}

function openProductDetails(productId) {

  const product = products.find(
    product => product.id === productId
  );

  if (!product) return;

  const mainImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : null;

  productModalBody.innerHTML = `

    <div class="modal-product-layout">

      <div class="modal-product-gallery">

        ${
          mainImage
            ? `
              <img
                id="modalMainImage"
                src="${mainImage}"
                alt="${product.name}"
                class="modal-main-image"
              >
            `
            : `
              <div class="modal-product-icon">
                ${product.icon || "📦"}
              </div>
            `
        }

        <div class="modal-thumbnails">

          ${
            product.images
              ? product.images.map(image => `

                  <img
                    src="${image}"
                    class="modal-thumbnail"
                    onclick="changeModalImage('${image}')"
                    alt="${product.name}"
                  >

                `).join("")
              : ""
          }

        </div>

      </div>


      <div class="modal-product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h2>
          ${product.name}
        </h2>

        <div class="modal-price">
          ${formatPrice(product.price)}
        </div>

        <p class="modal-description">
          ${product.description}
        </p>

        <div class="modal-details">
          ${formatDetails(product.details)}
        </div>

        <button
          class="btn btn-primary modal-add-button"
          onclick="addToCart(${product.id})"
        >
          Agregar al carrito
        </button>

      </div>

    </div>

  `;

  productModal.classList.add("open");

  document.body.style.overflow = "hidden";
}

function closeProductDetails() {

  productModal.classList.remove("open");

  document.body.style.overflow = "";

}

function changeModalImage(image) {

  const mainImage =
    document.getElementById("modalMainImage");

  if (mainImage) {
    mainImage.src = image;
  }

}

function formatDetails(details) {

  if (!details) {
    return "";
  }

  return details
    .trim()
    .split("\n")
    .map(line => {

      const cleanLine = line.trim();

      if (!cleanLine) {
        return "<br>";
      }

      if (cleanLine.endsWith(":")) {
        return `<h4>${cleanLine}</h4>`;
      }

      return `<p>${cleanLine}</p>`;

    })
    .join("");
}

function addToCart(productId) {
  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  persistCart();
  renderCart();
  showToast();
}

function changeQuantity(productId, delta) {
  const item = cart.find(entry => entry.productId === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.productId !== productId);
  }

  persistCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(entry => entry.productId !== productId);
  persistCart();
  renderCart();
}

function persistCart() {
  localStorage.setItem("techEmprendeCart", JSON.stringify(cart));
}

function getCartDetails() {
  return cart.map(item => {
    const product = products.find(product => product.id === item.productId);
    return { ...item, product };
  }).filter(item => item.product);
}

function renderCart() {
  const details = getCartDetails();

  cartItems.innerHTML = details.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">

  ${
    item.product.images && item.product.images.length > 0

      ? `
        <img
          src="${item.product.images[0]}"
          alt="${item.product.name}"
          class="cart-product-image"
        >
      `

      : item.product.icon || "📦"
  }
</div>
      <div>
        <h4>${item.product.name}</h4>
        <small>${formatPrice(item.product.price)}</small>
        <div class="quantity-control">
          <button data-action="decrease" data-id="${item.productId}">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${item.productId}">+</button>
        </div>
      </div>

      <button class="remove-button" data-action="remove" data-id="${item.productId}">
        Eliminar
      </button>
    </div>
  `).join("");

  const totalUnits = details.reduce((sum, item) => sum + item.quantity, 0);
  const total = details.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  cartCount.textContent = totalUnits;
  cartTotal.textContent = formatPrice(total);
  emptyCart.classList.toggle("hidden", details.length > 0);
  checkoutButton.disabled = details.length === 0;

  cartItems.querySelectorAll("button[data-action]").forEach(button => {
    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    button.addEventListener("click", () => {
      if (action === "increase") changeQuantity(id, 1);
      if (action === "decrease") changeQuantity(id, -1);
      if (action === "remove") removeFromCart(id);
    });
  });
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("visible");
  cartPanel.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("visible");
  cartPanel.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast() {
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function buildWhatsappUrl(message) {
  if (CONFIG.whatsappNumber.includes("X")) {
    alert("Configura primero tu número de WhatsApp en app.js.");
    return null;
  }

  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function checkoutByWhatsapp() {
  const details = getCartDetails();
  if (!details.length) return;

  const lines = details.map(item => {
    const subtotal = item.product.price * item.quantity;
    return `• ${item.product.name} x${item.quantity} — ${formatPrice(subtotal)}`;
  });

  const total = details.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const message = [
    "Hola, quiero realizar el siguiente pedido:",
    "",
    ...lines,
    "",
    `Total estimado: ${formatPrice(total)}`,
    "",
    "¿Me pueden confirmar disponibilidad y forma de entrega?"
  ].join("\n");

  const url = buildWhatsappUrl(message);
  if (url) window.open(url, "_blank", "noopener,noreferrer");
}

searchInput.addEventListener("input", renderProducts);
cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
checkoutButton.addEventListener("click", checkoutByWhatsapp);

clearCartButton.addEventListener("click", () => {
  cart = [];
  persistCart();
  renderCart();
});

generalWhatsappButton.addEventListener("click", event => {
  const url = buildWhatsappUrl("Hola, quiero consultar por sus productos tecnológicos.");
  if (!url) {
    event.preventDefault();
    return;
  }

  generalWhatsappButton.href = url;
});

document.getElementById("year").textContent = new Date().getFullYear();

buildFilters();
renderProducts();
renderCart();
productModalClose.addEventListener(
  "click",
  closeProductDetails
);

productModal.addEventListener("click", event => {

  if (event.target === productModal) {
    closeProductDetails();
  }

});