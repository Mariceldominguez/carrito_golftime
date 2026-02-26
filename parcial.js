// clases (funciones constructoras)
class Producto {
  constructor(id, nombre, descripcion, precio, imagenes, categoria) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precio = precio;
    this.imagenes = imagenes;
    this.categoria = categoria;
  }
}

class ItemCarrito {
  constructor(producto, cantidad = 1) {
    this.producto = producto;
    this.cantidad = cantidad;
  }
}

// configuración y datos
const RUTA_IMAGENES = "img/";
const CLAVE_CARRITO = "carrito";

const productos = [
  new Producto(
    1,
    "Guante GolfTime ProGrip",
    "Guante de cuero sintético con ajuste elástico y máximo agarre.",
    14500,
    ["guantes-adelante.jpg", "guantes-atras.jpg"],
    "Accesorios"
  ),
  new Producto(
    2,
    "Pelotas Titleist Tour Soft (Pack x12)",
    "Pelotas de alto rendimiento con núcleo elástico y tacto suave.",
    28000,
    ["pelota_caja.jpg", "pelota_modelo.jpg"],
    "Pelotas"
  ),
  new Producto(
    3,
    "Gorra Callaway Golf Classic",
    "Gorra con tecnología Dri-FIT para máxima comodidad en el campo.",
    16500,
    ["gorra-adelante.jpeg", "gorra-atras.jpeg"],
    "Indumentaria"
  ),
  new Producto(
    4,
    "Bolso TaylorMade Travel Pro",
    "Bolso de golf con compartimentos amplios y ruedas reforzadas.",
    95000,
    ["bolsa_golf.jpg", "bolsa_arriba.jpg"],
    "Bolsos"
  ),
  new Producto(
    5,
    "Polo GolfTime Elite",
    "Remera técnica de secado rápido con protección UV.",
    32500,
    ["remera-adelante.jpeg", "remera-atras.jpeg"],
    "Indumentaria"
  ),
  new Producto(
    6,
    "Putter Odyssey White Hot",
    "Putter profesional con balance de precisión y grip ergonómico.",
    185000,
    ["palo_1.jpg", "palo_2.jpg"],
    "Palos"
  ), 
  new Producto(
    7,
    "Pelotas TaylorMade Tour Response Stripe (Neon) x12",
    "Pack x12 de alta visibilidad con franja Stripe para mejor alineación y control.",
    31000,
    ["taylormade-stripe-caja.jpeg", "taylormade-stripe-pelota.jpeg"],
    "Pelotas"
  ),
  new Producto(
    8,
    "Guante TaylorMade Tour Preferred",
    "Guante de cuero premium con ajuste cómodo y excelente agarre. Alta respiración.",
    21000,
    ["guante-taylormade-frente.jpeg", "guante-taylormade-dorso.jpeg"],
    "Accesorios"
  ),
  new Producto(
    9,
    "Carro + Bolso Wilson Nexus (Combo)",
    "Combo práctico: bolso Wilson Nexus con carrito para transportar tu equipo cómodamente.",
    165000,
    ["carrito-wilson.jpeg", "bolso-wilson-nexus.jpeg"],
    "Bolsos"
  ),
  new Producto(
    10,
    "Putter TaylorMade Spider GT (Blanco)",
    "Putter de alto MOI para mayor estabilidad y control. Diseño moderno y alineación mejorada.",
    195000,
    ["putter-taylormade-completo.jpeg", "putter-taylormade-lado.jpeg"],
    "Palos"
  ),
  new Producto(
  11,
  "Polo GolfTime Performance",
  "Polo técnico de secado rápido, liviano y respirable. Ideal para jugar cómodo y con estilo.",
  39500,
  ["polo-verde.jpeg", "polo-azul-marino.jpeg"],
  "Indumentaria"
),
new Producto(
  12,
  "Putter TaylorMade Spider Rojo",
  "Putter de alto MOI con diseño Spider para máxima estabilidad y precisión.",
  215000,
  ["putter-rojo-frente.jpeg", "putter-rojo-arriba.jpeg"],
  "Palos"
),

];


// referencias al dom
const contenedorProductos = document.getElementById("productos");
const contenedorModal = document.getElementById("modal");

const botonVerCarrito = document.getElementById("btn-ver-carrito");

const cantidadCarrito = document.getElementById("cantidad-carrito");
const textoCarrito = document.getElementById("texto-carrito");
const totalCarrito = document.getElementById("total-carrito");

const mensajeAgregado = document.getElementById("mensaje-agregado");


// Estado
let carrito = [];

// Cargar carrito desde localStorage (uso de localStorage)
const carritoGuardado = localStorage.getItem(CLAVE_CARRITO);
if (carritoGuardado) {
  try {
    const datos = JSON.parse(carritoGuardado) ?? [];
    // Reconstruyo items de carrito con la clase ItemCarrito y Producto
    carrito = datos.map((item) => {
      const prodOriginal = productos.find((p) => p.id === item.producto.id);
      return new ItemCarrito(prodOriginal ?? item.producto, item.cantidad);
    });
  } catch {
    carrito = [];
  }
}


// Utilidades

const formatearPesos = (numero) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(numero);

function guardarCarrito() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function obtenerCategoriasUnicas() {
  const conjunto = new Set(productos.map((producto) => producto.categoria));
  return ["Todas", ...Array.from(conjunto)];
}

function actualizarMiniCarrito() {
  const totalProductos = carrito.reduce(
    (acumulador, item) => acumulador + item.cantidad,
    0
  );

  const totalPrecio = carrito.reduce(
    (acumulador, item) => acumulador + item.cantidad * item.producto.precio,
    0
  );

  const texto = totalProductos === 1
    ? " producto agregado"
    : " productos agregados";

  cantidadCarrito.textContent = totalProductos;
  textoCarrito.textContent = texto;
  totalCarrito.textContent = formatearPesos(totalPrecio);
}

function mostrarMensajeAgregado(nombreProducto) {
  mensajeAgregado.textContent = `${nombreProducto} agregado`;
  mensajeAgregado.classList.add("mostrar");
  setTimeout(() => mensajeAgregado.classList.remove("mostrar"), 2000);
}


// Banner de oferta por categoría (rotación + interacción)

let bannerOfertaActual = null;
let timeoutBannerOferta = null;

// Cada categoría tiene varias ofertas posibles (para que rote distinto)

const ofertasPorCategoria = {
  Accesorios: [
    { texto: "2x1 en guantes GolfTime ProGrip 🧤", productoId: 1 },
    { texto: "20% OFF en tu segundo guante 🧤", productoId: 1 }
  ],
  Pelotas: [
    { texto: "10% OFF en pelotas Titleist Tour Soft ⛳", productoId: 2 },
    { texto: "Llevando 2 cajas, la 3º con 30% OFF ⛳", productoId: 2 }
  ],
  Indumentaria: [
    { texto: "15% OFF en polos y gorras 👕🧢", productoId: 5 },
    { texto: "Combo Polo + Gorra con precio especial 👕🧢", productoId: 3 }
  ],
  Bolsos: [
    { texto: "Descuento en bolsos TaylorMade Travel Pro 🎒", productoId: 4 },
    { texto: "Envío bonificado en bolsos seleccionados 🎒", productoId: 4 }
  ],
  Palos: [
    { texto: "Cuotas sin interés en putters Odyssey 🏌️‍♀️", productoId: 6 },
    { texto: "Upgrade a putter Odyssey con precio especial 🏌️‍♀️", productoId: 6 }
  ],
  Todas: [
    { texto: "GolfTime: descubrí todas las categorías con las mejores promos ✨", productoId: 1 }
  ]
};

//  Video distinto por categoría 
const videosPorCategoria = {
  Accesorios: "banner-accesorios.mp4",
  Pelotas: "banner-pelotas.mp4",
  Indumentaria: "banner-indumentaria.mp4",
  Bolsos: "banner-bolsos.mp4",
  Palos: "banner-palos.mp4",
  Todas: "banner-principal.mp4"
};


//  Etiqueta  por producTO
const promosPorProducto = {
  1: "2x1",       // Guante
  2: "10% OFF",   // Pelotas (SuperSoft / Tour Soft)
  3: "15% OFF",   // Gorra
  4: "ENVÍO GRATIS",     // Bolso (o "DESC.")
  5: "15% OFF",   // Polo
  6: "NUEVO"     // Putter
};


function mostrarBannerOferta(categoriaSeleccionada) {
    // 🔍 Extrae porcentaje del texto (ej: "20% OFF")
  function extraerPorcentaje(texto) {
    const match = texto.match(/(\d+)\s*%/);
    return match ? Number(match[1]) : null;
  }

  // Si ya existe un banner abierto: cerrarlo
  if (bannerOfertaActual) {
    bannerOfertaActual.close();
    bannerOfertaActual.remove();
    bannerOfertaActual = null;
  }

  if (timeoutBannerOferta) {
    clearTimeout(timeoutBannerOferta);
    timeoutBannerOferta = null;
  }

  // Elegir oferta aleatoria
  const listaOfertas =
    ofertasPorCategoria[categoriaSeleccionada] || ofertasPorCategoria.Todas;

  const oferta = listaOfertas[Math.floor(Math.random() * listaOfertas.length)];
    const porcentaje = extraerPorcentaje(oferta.texto);


  // Crear el dialog modal
  const dialog = document.createElement("dialog");
  dialog.classList.add("banner-dialog");

  const contenedor = document.createElement("div");
  contenedor.classList.add("banner-dialog-contenido");
    //  Etiqueta circular con % real de la promo
  if (porcentaje !== null) {
const etiquetaPromo = document.createElement("span");
etiquetaPromo.classList.add("etiqueta-banner");
etiquetaPromo.textContent = `-${porcentaje}%`;
contenedor.append(etiquetaPromo);
  }


// Video según categoría
  const archivoVideo =
    videosPorCategoria[categoriaSeleccionada] || videosPorCategoria.Todas;

  const video = document.createElement("video");
  video.classList.add("video-banner-oferta");

  video.src = "img/" + archivoVideo;
  video.autoplay = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.style.cursor = "pointer";

video.addEventListener("click", () => {

// Banner principal: sin acción
  if (categoriaSeleccionada === "Todas") return;

  const productoPromo = productos.find((p) => p.id === oferta.productoId);

// Abre el detalle del producto en promo
  if (productoPromo) {
    dialog.close();
    dialog.remove();
    bannerOfertaActual = null;
    mostrarDetalleProducto(productoPromo);
  }
});

  // Texto debajo del video
  const texto = document.createElement("p");
  texto.classList.add("texto-banner-oferta");
  texto.textContent = oferta.texto;
  

  // Botón cerrar
  const botonCerrar = document.createElement("button");
  botonCerrar.classList.add("cerrar-banner");
  botonCerrar.textContent = "×";
  botonCerrar.addEventListener("click", () => {
    dialog.close();
    dialog.remove();
    bannerOfertaActual = null;

    // Por si estaba el timer corriendo
    if (timeoutBannerOferta) {
      clearTimeout(timeoutBannerOferta);
      timeoutBannerOferta = null;
    }
  });

  // Agregar todo al contenedor
  contenedor.append(botonCerrar, video, texto);
  dialog.append(contenedor);
  document.body.append(dialog);

  // Mostrar modal
  dialog.showModal();
  bannerOfertaActual = dialog;


  // Cerrar a los 10 segundos
  timeoutBannerOferta = setTimeout(() => {
    if (bannerOfertaActual) {
      bannerOfertaActual.close();
      bannerOfertaActual.remove();
      bannerOfertaActual = null;
    }
  }, 10000);
}


// Catálogo

function crearTarjetaProducto(producto) {
  const elemento = document.createElement("li");

  // Contenedor de imágenes (hover cambia de frente a dorso)
  const contenedorImagenes = document.createElement("div");
  contenedorImagenes.classList.add("contenedor-imagen-producto");
  

  //  Círculo promo dinámico (según id)
const promoTexto = promosPorProducto[producto.id];

if (promoTexto) {
const etiquetaPromo = document.createElement("span");
etiquetaPromo.classList.add("etiqueta-oferta");
etiquetaPromo.textContent = promoTexto;
contenedorImagenes.append(etiquetaPromo);
}


  const imagenFrente = document.createElement("img");
  imagenFrente.src = RUTA_IMAGENES + producto.imagenes[0];
  imagenFrente.alt = producto.nombre;
  imagenFrente.classList.add("img-frente");

  const imagenDorso = document.createElement("img");
  const imagenDorsoSrc = producto.imagenes[1] || producto.imagenes[0];
  imagenDorso.src = RUTA_IMAGENES + imagenDorsoSrc;
  imagenDorso.alt = producto.nombre;
  imagenDorso.classList.add("img-dorso");

  contenedorImagenes.append(imagenFrente, imagenDorso);


  
  // Información
  const contenedorInfo = document.createElement("div");

  const titulo = document.createElement("h2");
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement("p");
descripcion.textContent = producto.descripcion;
descripcion.classList.add("producto-desc");

const precio = document.createElement("p");
precio.textContent = formatearPesos(producto.precio);
precio.classList.add("producto-precio");

const cuotas = document.createElement("p");
cuotas.classList.add("texto-cuotas");
cuotas.textContent = "12 cuotas sin interés";

const categoria = document.createElement("p");
categoria.textContent = producto.categoria;
categoria.classList.add("producto-cat");

  const pieTarjeta = document.createElement("footer");
  pieTarjeta.classList.add("producto-acciones");

  const botonDetalle = document.createElement("button");
  botonDetalle.type = "button";
  botonDetalle.textContent = "Ver detalle";
  botonDetalle.addEventListener("click", () => mostrarDetalleProducto(producto));

  const botonAgregar = document.createElement("button");
  botonAgregar.type = "button";
  botonAgregar.textContent = "Agregar";
  botonAgregar.addEventListener("click", () => agregarProductoAlCarrito(producto));

  pieTarjeta.append(botonDetalle, botonAgregar);
contenedorInfo.append(titulo, descripcion, precio, cuotas, categoria, pieTarjeta);

  elemento.append(contenedorImagenes, contenedorInfo);

  return elemento;
}

function mostrarCatalogo(listadoProductos) {
  contenedorProductos.replaceChildren();
  listadoProductos.forEach((producto) => {
    const tarjeta = crearTarjetaProducto(producto);
    contenedorProductos.append(tarjeta);
  });
}

function inicializarFiltroCategorias() {
  const navCategorias = document.getElementById("nav-categorias");
  navCategorias.replaceChildren();

  const categorias = obtenerCategoriasUnicas();
  let categoriaActiva = "Todas";

  function aplicarFiltro(categoria) {
    categoriaActiva = categoria;

    const productosFiltrados =
      categoria === "Todas"
        ? productos
        : productos.filter((p) => p.categoria === categoria);

    mostrarCatalogo(productosFiltrados);
    mostrarBannerOferta(categoria);

    [...navCategorias.querySelectorAll("button")].forEach((btn) => {
      btn.classList.toggle("activa", btn.dataset.cat === categoriaActiva);
    });
  }

  categorias.forEach((categoria) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = categoria;
    btn.dataset.cat = categoria;

    btn.addEventListener("click", () => aplicarFiltro(categoria));

    if (categoria === categoriaActiva) btn.classList.add("activa");

    navCategorias.append(btn);
  });

  aplicarFiltro("Todas");
}



// ===================== DETALLE DE PRODUCTO (MODAL + GALERÍA + TECLADO) =====================
function mostrarDetalleProducto(producto) {
  const ventanaModal = document.createElement("dialog");
  ventanaModal.classList.add("modal", "modal-detalle");
  ventanaModal.tabIndex = -1;

  const contenedor = document.createElement("div");
  contenedor.classList.add("detalle");

  //  Cartel "agregado al carrito" (adelante)
  const mensajeDetalle = document.createElement("div");
  mensajeDetalle.classList.add("mensaje-detalle");
  contenedor.append(mensajeDetalle);

  function mostrarMensajeDetalle(texto) {
    mensajeDetalle.textContent = texto;
    mensajeDetalle.classList.add("mostrar");
    setTimeout(() => mensajeDetalle.classList.remove("mostrar"), 1600);
  }

  // Botón cerrar
  const botonCerrar = document.createElement("button");
  botonCerrar.type = "button";
  botonCerrar.classList.add("btn-cerrar-x");
  botonCerrar.textContent = "×";
  botonCerrar.addEventListener("click", () => ventanaModal.close());



  // ================= GALERÍA =================
  let indiceImagen = 0;

  const contenedorGaleria = document.createElement("div");
  contenedorGaleria.classList.add("galeria-detalle");

  const filaImagen = document.createElement("div");
  filaImagen.classList.add("fila-imagen");

  //  Promo en el detalle (pegado a la imagen)
const promoTexto = promosPorProducto[producto.id];
if (promoTexto) {
  const etiquetaDetalle = document.createElement("span");
  etiquetaDetalle.classList.add("etiqueta-detalle");
  etiquetaDetalle.textContent = promoTexto;
  filaImagen.append(etiquetaDetalle); // 
}


  const botonAnterior = document.createElement("button");
  botonAnterior.type = "button";
  botonAnterior.textContent = "◀";
  botonAnterior.classList.add("btn-galeria");

  const imagen = document.createElement("img");
  imagen.src = RUTA_IMAGENES + producto.imagenes[indiceImagen];
  imagen.alt = producto.nombre;

  const botonSiguiente = document.createElement("button");
  botonSiguiente.type = "button";
  botonSiguiente.textContent = "▶";
  botonSiguiente.classList.add("btn-galeria");


  function actualizarImagen(delta) {
    const total = producto.imagenes.length;
    if (total <= 1) return;
    indiceImagen = (indiceImagen + delta + total) % total;
    imagen.src = RUTA_IMAGENES + producto.imagenes[indiceImagen];
  }

  actualizarImagen(0);

  botonAnterior.addEventListener("click", () => actualizarImagen(-1));
  botonSiguiente.addEventListener("click", () => actualizarImagen(1));

  filaImagen.append(botonAnterior, imagen, botonSiguiente);
contenedorGaleria.append(filaImagen);

  // ================= INFO =================


  const titulo = document.createElement("h1");
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement("p");
  descripcion.textContent = producto.descripcion;

  const separador = document.createElement("hr");

  const precio = document.createElement("p");
  precio.textContent = formatearPesos(producto.precio);

  const cuotas = document.createElement("p");
cuotas.classList.add("texto-cuotas");
cuotas.textContent = "12 cuotas sin interés";


  const categoria = document.createElement("p");
  categoria.textContent = `Categoría: ${producto.categoria}`;

  const pieDetalle = document.createElement("footer");

  const botonAgregar = document.createElement("button");
  botonAgregar.type = "button";
  botonAgregar.textContent = "Agregar al carrito";
  botonAgregar.addEventListener("click", () => {
    agregarProductoAlCarrito(producto);
    mostrarMensajeDetalle("Producto agregado al carrito");
  });

  pieDetalle.append(botonAgregar);

  const garantia = document.createElement("p");
  garantia.textContent = "Garantía de satisfacción de 30 días.";

  // ================= ARMADO =================

contenedor.append(
  botonCerrar,
  contenedorGaleria,
  titulo,
  descripcion,
  separador,
  precio,
  cuotas,       
  categoria,
  pieDetalle,
  garantia
);


  ventanaModal.append(contenedor);
  document.body.append(ventanaModal);

  ventanaModal.showModal();
  ventanaModal.focus();

  // Teclado (flechas)
  ventanaModal.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") actualizarImagen(1);
    if (e.key === "ArrowLeft") actualizarImagen(-1);
  });

  ventanaModal.addEventListener("close", () => ventanaModal.remove());
}



// ===================== CARRITO =====================


function agregarProductoAlCarrito(producto) {
  const itemExistente = carrito.find(
    (item) => item.producto.id === producto.id
  );

  // Mismo producto una sola vez, aumento cantidad
  if (itemExistente) {
    itemExistente.cantidad += 1;
  } else {
    carrito.push(new ItemCarrito(producto, 1));
  }

  guardarCarrito();
  actualizarMiniCarrito();
  mostrarMensajeAgregado(producto.nombre);
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  actualizarMiniCarrito();
}


// ===================== MODAL DEL CARRITO =====================


function mostrarCarrito() {
  const ventanaModal = document.createElement("dialog");
  ventanaModal.classList.add("modal");

  const contenedor = document.createElement("div");
  contenedor.classList.add("carrito");

  const botonCerrar = document.createElement("button");
  botonCerrar.type = "button";
  botonCerrar.classList.add("btn-cerrar-x");
  botonCerrar.textContent = "×";
  botonCerrar.addEventListener("click", () => ventanaModal.close());

  const titulo = document.createElement("h2");
  titulo.textContent = "Carrito";

  const tabla = document.createElement("table");
  tabla.classList.add("tabla-carrito");

  const encabezadoTabla = document.createElement("thead");
  const filaEncabezado = document.createElement("tr");
  const columnas = [
    "Ítem",
    "Artículo",
    "Descripción",
    "Precio",
    "Cantidad",
    "Total",
    "Acciones"
  ];

  columnas.forEach((texto) => {
    const celdaEncabezado = document.createElement("th");
    celdaEncabezado.textContent = texto;
    filaEncabezado.append(celdaEncabezado);
  });

  encabezadoTabla.append(filaEncabezado);
  tabla.append(encabezadoTabla);

  const cuerpoTabla = document.createElement("tbody");
  tabla.append(cuerpoTabla);

  const contenedorTotal = document.createElement("div");
  contenedorTotal.classList.add("total-carrito");

  const textoTotal = document.createElement("strong");
  textoTotal.textContent = "Total: ";

  const montoTotal = document.createElement("span");
  contenedorTotal.append(textoTotal, montoTotal);

  const pieCarrito = document.createElement("footer");
  pieCarrito.classList.add("carrito-footer");

  const botonContinuar = document.createElement("button");
  botonContinuar.type = "button";
  botonContinuar.classList.add("btn-continuar");
  botonContinuar.textContent = "Continuar comprando";
  botonContinuar.addEventListener("click", () => ventanaModal.close());

  pieCarrito.append(botonContinuar);

  let botonVaciar;
  let botonPagar;

  if (carrito.length > 0) {
    botonVaciar = document.createElement("button");
    botonVaciar.type = "button";
    botonVaciar.classList.add("btn-vaciar");
    botonVaciar.textContent = "Vaciar carrito";

    botonPagar = document.createElement("button");
    botonPagar.type = "button";
    botonPagar.classList.add("btn-pagar");
    botonPagar.textContent = "Pagar";

    pieCarrito.prepend(botonVaciar);
    pieCarrito.append(botonPagar);
  }

  function recalcularTotal() {
    const total = carrito.reduce(
      (acumulador, item) => acumulador + item.cantidad * item.producto.precio,
      0
    );
    montoTotal.textContent = formatearPesos(total);
    actualizarMiniCarrito();

    if (carrito.length === 0) {
      cuerpoTabla.replaceChildren();

      const filaVacia = document.createElement("tr");
      const celdaVacia = document.createElement("td");
      celdaVacia.colSpan = 7;
      celdaVacia.classList.add("texto-centrado");
      celdaVacia.textContent = "No hay productos en el carrito.";
      filaVacia.append(celdaVacia);
      cuerpoTabla.append(filaVacia);

      if (botonVaciar) {
        botonVaciar.remove();
        botonVaciar = undefined;
      }
      if (botonPagar) {
        botonPagar.remove();
        botonPagar = undefined;
      }
    }
  }

  function construirFila(item, indice) {
    const { producto, cantidad } = item;
    const fila = document.createElement("tr");

    const celdaIndice = document.createElement("td");
    celdaIndice.textContent = String(indice + 1);

    const celdaArticulo = document.createElement("td");
    const imagenMini = document.createElement("img");
    imagenMini.src = RUTA_IMAGENES + producto.imagenes[0];
    imagenMini.alt = producto.nombre;
    imagenMini.classList.add("mini-img-carrito");

    const nombreArticulo = document.createElement("strong");
    nombreArticulo.textContent = producto.nombre;

    celdaArticulo.append(imagenMini, nombreArticulo);

    const celdaDescripcion = document.createElement("td");
    celdaDescripcion.textContent = producto.descripcion;

    const celdaPrecio = document.createElement("td");
    celdaPrecio.textContent = formatearPesos(producto.precio);

    const celdaCantidad = document.createElement("td");
    const inputCantidad = document.createElement("input");
    inputCantidad.type = "number";
    inputCantidad.min = "1";
    inputCantidad.value = String(cantidad);
    inputCantidad.classList.add("input-cantidad");
    inputCantidad.setAttribute("aria-label", `Cantidad para ${producto.nombre}`);

    const botonActualizar = document.createElement("button");
    botonActualizar.type = "button";
    botonActualizar.classList.add("btn-actualizar");
    botonActualizar.textContent = "Actualizar";
    botonActualizar.title = "Actualizar cantidad";

    celdaCantidad.append(inputCantidad, botonActualizar);

    const celdaTotal = document.createElement("td");
    celdaTotal.textContent = formatearPesos(cantidad * producto.precio);

    const celdaAcciones = document.createElement("td");
    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.classList.add("btn-eliminar");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.title = "Eliminar producto del carrito";
    celdaAcciones.append(botonEliminar);

    fila.append(
      celdaIndice,
      celdaArticulo,
      celdaDescripcion,
      celdaPrecio,
      celdaCantidad,
      celdaTotal,
      celdaAcciones
    );

    // Actualizar cantidad

    botonActualizar.addEventListener("click", () => {
      const nuevaCantidad = Number.parseInt(inputCantidad.value, 10);
      if (Number.isNaN(nuevaCantidad) || nuevaCantidad <= 0) {
        return;
      }
      item.cantidad = nuevaCantidad;
      celdaTotal.textContent = formatearPesos(
        item.cantidad * item.producto.precio
      );
      guardarCarrito();
      recalcularTotal();
    });

    // Eliminar producto
    botonEliminar.addEventListener("click", () => {
      carrito = carrito.filter(
        (elemento) => elemento.producto.id !== producto.id
      );
      fila.remove();
      guardarCarrito();
      recalcularTotal();
    });

    return fila;
  }

  if (carrito.length === 0) {
    const filaVacia = document.createElement("tr");
    const celdaVacia = document.createElement("td");
    celdaVacia.colSpan = 7;
    celdaVacia.classList.add("texto-centrado");
    celdaVacia.textContent = "No hay productos en el carrito.";
    filaVacia.append(celdaVacia);
    cuerpoTabla.append(filaVacia);
  } else {
    carrito.forEach((item, indice) => {
      const fila = construirFila(item, indice);
      cuerpoTabla.append(fila);
    });
  }

  recalcularTotal();

  contenedor.append(botonCerrar, titulo, tabla, contenedorTotal, pieCarrito);
  ventanaModal.append(contenedor);
  contenedorModal.append(ventanaModal);

  ventanaModal.showModal();
  ventanaModal.addEventListener("close", () => ventanaModal.remove());

  if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {
      vaciarCarrito();
      recalcularTotal();
    });
  }

  if (botonPagar) {
    botonPagar.addEventListener("click", () => {
      ventanaModal.close();
      mostrarFormularioPago();
    });
  }
}

function generarNumeroPedido() {
  const numero = Math.floor(1000 + Math.random() * 9000);
  return `GT-${numero}`;
}

function mostrarMensajeFinalCompra() {
  const dialog = document.createElement("dialog");
  dialog.classList.add("modal", "modal-detalle", "modal-exito");

  const contenedor = document.createElement("div");
  contenedor.classList.add("detalle", "detalle-exito");

  const botonCerrar = document.createElement("button");
  botonCerrar.type = "button";
  botonCerrar.classList.add("btn-cerrar-x");
  botonCerrar.textContent = "×";
  botonCerrar.addEventListener("click", () => dialog.close());

  //  Datos que querés mostrar
  const pedido = generarNumeroPedido();
  const entrega = "24 a 48 hs hábiles";

  const titulo = document.createElement("h1");
  titulo.textContent = " ¡Pedido confirmado!";

  const pPedido = document.createElement("p");
pPedido.classList.add("texto-centrado");

const strongPedido = document.createElement("strong");
strongPedido.textContent = `Pedido #${pedido}`;

pPedido.append(strongPedido);


const pMail = document.createElement("p");
pMail.classList.add("texto-centrado");
pMail.textContent = "Te enviamos los detalles al email.";


const pEntrega = document.createElement("p");
pEntrega.classList.add("texto-centrado");

const iconoEntrega = document.createTextNode("⏱ ");

const strongEntrega = document.createElement("strong");
strongEntrega.textContent = "Entrega estimada:";

const textoEntrega = document.createTextNode(` ${entrega}`);

pEntrega.append(iconoEntrega, strongEntrega, textoEntrega);


  const gracias = document.createElement("p");
  gracias.classList.add("texto-centrado");
  gracias.textContent = "Gracias por elegir GolfTime.";

  const pie = document.createElement("footer");
  const btnOk = document.createElement("button");
  btnOk.type = "button";
  btnOk.textContent = "Aceptar";
  btnOk.addEventListener("click", () => dialog.close());
  pie.append(btnOk);

  contenedor.append(
    botonCerrar,
    titulo,
    pPedido,
    pMail,
    pEntrega,
    gracias,
    pie
  );

  dialog.append(contenedor);
  document.body.append(dialog);

  dialog.showModal();
  dialog.addEventListener("close", () => dialog.remove());
}


// ===================== FORMULARIO DE PAGO Y DATOS DEL CLIENTE  =====================
function mostrarFormularioPago() {
  const ventanaModal = document.createElement("dialog");
  ventanaModal.classList.add("modal");

  const contenedor = document.createElement("div");
  contenedor.classList.add("carrito");

  const botonCerrar = document.createElement("button");
  botonCerrar.type = "button";
  botonCerrar.classList.add("btn-cerrar-x");
  botonCerrar.textContent = "×";
  botonCerrar.addEventListener("click", () => ventanaModal.close());

  const titulo = document.createElement("h2");
  titulo.textContent = "Datos del cliente y pago";

  const formulario = document.createElement("form");
  formulario.id = "form-pago";

  function crearCampo(id, etiqueta, tipo = "text", requerido = true) {
    const grupo = document.createElement("div");
    grupo.classList.add("grupo-campo");

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = etiqueta;

    const input = document.createElement("input");
    input.id = id;
    input.name = id;
    input.type = tipo;
    if (requerido) {
      input.required = true;
    }

    grupo.append(label, input);
    return { grupo, input };
  }

 // Datos del cliente 
const campoNombre = crearCampo("nombre", "Nombre y apellido");
const campoTelefono = crearCampo("telefono", "Teléfono");
const campoEmail = crearCampo("email", "Email", "email");

const filaTelefonoEmail = document.createElement("div");
filaTelefonoEmail.classList.add("fila-2");
filaTelefonoEmail.append(campoTelefono.grupo, campoEmail.grupo);


// Dirección (nuevo)
const campoCalle = crearCampo("calle", "Calle");
const campoAltura = crearCampo("altura", "Altura", "text");
const campoCP = crearCampo("cp", "Código postal");
const campoCiudad = crearCampo("ciudad", "Ciudad");

const filaCalleAltura = document.createElement("div");
filaCalleAltura.classList.add("fila-2");
filaCalleAltura.append(campoCalle.grupo, campoAltura.grupo);

const filaCPCiudad = document.createElement("div");
filaCPCiudad.classList.add("fila-2");
filaCPCiudad.append(campoCP.grupo, campoCiudad.grupo);


// Fecha de entrega
const campoFecha = crearCampo("fecha-entrega", "Fecha de entrega", "date");


  // Método de pago
  const grupoMetodo = document.createElement("div");
  grupoMetodo.classList.add("grupo-campo");

  const labelMetodo = document.createElement("label");
  labelMetodo.htmlFor = "metodo-pago";
  labelMetodo.textContent = "Método de pago";

  const selectMetodo = document.createElement("select");
  selectMetodo.id = "metodo-pago";
  selectMetodo.name = "metodo-pago";
  selectMetodo.required = true;

  const opcionVacia = document.createElement("option");
  opcionVacia.value = "";
  opcionVacia.textContent = "Seleccioná una opción";

  const opcionTarjeta = document.createElement("option");
  opcionTarjeta.value = "tarjeta";
  opcionTarjeta.textContent = "Tarjeta de crédito/débito";

  const opcionTransferencia = document.createElement("option");
  opcionTransferencia.value = "transferencia";
  opcionTransferencia.textContent = "Transferencia bancaria";



  selectMetodo.append(opcionVacia, opcionTarjeta, opcionTransferencia);
  grupoMetodo.append(labelMetodo, selectMetodo);

  // Mensaje para transferencia
  const mensajeTransferencia = document.createElement("p");
  mensajeTransferencia.textContent =
    "Luego de confirmar la compra te enviaremos los datos bancarios por email.";
  mensajeTransferencia.classList.add("mensaje-transferencia", "oculto");


  // Campo cuotas ( si es tarjeta)
  const grupoCuotas = document.createElement("div");
  grupoCuotas.classList.add("grupo-campo");

  const labelCuotas = document.createElement("label");
  labelCuotas.htmlFor = "cuotas";
  labelCuotas.textContent = "Cuotas";

  const selectCuotas = document.createElement("select");
  selectCuotas.id = "cuotas";
  selectCuotas.name = "cuotas";

  const opcionCuotasVacia = document.createElement("option");
  opcionCuotasVacia.value = "";
  opcionCuotasVacia.textContent = "Seleccioná cuotas";

  const opcion1 = document.createElement("option");
  opcion1.value = "1";
  opcion1.textContent = "1 cuota";

  const opcion3 = document.createElement("option");
  opcion3.value = "3";
  opcion3.textContent = "3 cuotas";

  const opcion6 = document.createElement("option");
  opcion6.value = "6";
  opcion6.textContent = "6 cuotas";

  const opcion12 = document.createElement("option");
  opcion12.value = "12";
  opcion12.textContent = "12 cuotas";

  selectCuotas.append(opcionCuotasVacia, opcion1, opcion3, opcion6, opcion12);

  grupoCuotas.append(labelCuotas, selectCuotas);
  grupoCuotas.style.display = "none";


  // ---- RESUMEN DE CUOTAS (total + valor por cuota) ----
  const resumenCuotas = document.createElement("p");
  resumenCuotas.classList.add("resumen-cuotas", "oculto");

  // Total actual del carrito
  const totalActual = carrito.reduce(
    (acc, item) => acc + item.cantidad * item.producto.precio,
    0
  );

  function actualizarResumenCuotas() {
    const cuotas = Number(selectCuotas.value);

    // si no hay cuotas seleccionadas o no es tarjeta, oculto
    if (!cuotas || selectMetodo.value !== "tarjeta") {
      resumenCuotas.classList.add("oculto");
      resumenCuotas.textContent = "";
      return;
    }

    const porCuota = Math.round(totalActual / cuotas);
    resumenCuotas.classList.remove("oculto");
    resumenCuotas.textContent = `Total: ${formatearPesos(totalActual)} — ${cuotas} cuotas de ${formatearPesos(porCuota)}`;
  }

  // actualizar cuando cambian cuotas
  selectCuotas.addEventListener("change", actualizarResumenCuotas);


  // ===================== DATOS DE TARJETA ( tarjeta) =====================
  const grupoTarjeta = document.createElement("div");
  grupoTarjeta.classList.add("grupo-campo");
  grupoTarjeta.style.display = "none";

  const tituloTarjeta = document.createElement("h3");
  tituloTarjeta.textContent = "Datos de la tarjeta";
  tituloTarjeta.style.margin = "0.5rem 0 0.2rem";
  tituloTarjeta.style.color = "#2f3e2f";

  function crearCampoTarjeta(id, etiqueta, placeholder, maxLength) {
    const grupo = document.createElement("div");
    grupo.classList.add("campo-tarjeta");

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = etiqueta;

    const input = document.createElement("input");
    input.id = id;
    input.name = id;
    input.type = "text";
    input.placeholder = placeholder;
    input.classList.add("input-tarjeta");
    if (maxLength) input.maxLength = String(maxLength);

    grupo.append(label, input);
    return { grupo, input };
  }

  const campoNumero = crearCampoTarjeta(
    "tarjeta-numero",
    "Número de tarjeta",
    "1234 5678 9012 3456",
    19
  );
  const campoNombreTarj = crearCampoTarjeta(
    "tarjeta-nombre",
    "Nombre del titular",
    "Ej.: María López",
    30
  );
  const campoVto = crearCampoTarjeta("tarjeta-vto", "Vencimiento", "MM/AA", 5);
  const campoCvv = crearCampoTarjeta("tarjeta-cvv", "Código de seguridad", "Ej.: 123", 4);

  // ayuda
  campoNumero.input.inputMode = "numeric";
  campoVto.input.inputMode = "numeric";
  campoCvv.input.inputMode = "numeric";

  // texto chico debajo del nombre
  const ayudaNombre = document.createElement("small");
  ayudaNombre.textContent = "Como aparece en la tarjeta.";
  ayudaNombre.classList.add("ayuda-tarjeta");

  // fila: vencimiento + cvv (imagen)
  const filaDos = document.createElement("div");
  filaDos.classList.add("tarjeta-grid-2");
  filaDos.append(campoVto.grupo, campoCvv.grupo);

  // === DOCUMENTO DEL TITULAR (DNI + número) ===
  const grupoDocumento = document.createElement("div");
  grupoDocumento.classList.add("campo-tarjeta");

  const labelDocumento = document.createElement("label");
  labelDocumento.textContent = "Documento del titular";

  const filaDocumento = document.createElement("div");
  filaDocumento.classList.add("tarjeta-doc-row");

  // select tipo doc
  const selectDoc = document.createElement("select");
  selectDoc.id = "doc-tipo";
  selectDoc.name = "doc-tipo";
  selectDoc.classList.add("input-tarjeta");

  ["DNI", "CUIL", "CUIT"].forEach((t) => {
    const op = document.createElement("option");
    op.value = t.toLowerCase();
    op.textContent = t;
    selectDoc.append(op);
  });

  // input número doc
  const inputDoc = document.createElement("input");
  inputDoc.id = "doc-numero";
  inputDoc.name = "doc-numero";
  inputDoc.type = "text";
  inputDoc.placeholder = "99.999.999";
  inputDoc.classList.add("input-tarjeta");
  inputDoc.inputMode = "numeric";

  filaDocumento.append(selectDoc, inputDoc);
  grupoDocumento.append(labelDocumento, filaDocumento);

  // columna izquierda 
  const tarjetaLeft = document.createElement("div");
  tarjetaLeft.classList.add("tarjeta-left");

  tarjetaLeft.append(
    campoNumero.grupo,
    campoNombreTarj.grupo,
    ayudaNombre,
    filaDos,
    grupoDocumento
  );


// Bloque derecho “tarjeta” gris como imagen ( visual)
const tarjetaRight = document.createElement("div");
tarjetaRight.classList.add("tarjeta-preview");

  //  CONTENIDO VISUAL
  const tarjetaTexto = document.createElement("div");
  tarjetaTexto.classList.add("tarjeta-preview-contenido");

  const tituloTP = document.createElement("p");
  tituloTP.classList.add("tp-titulo");
  tituloTP.textContent = "Tarjeta";

  const numeroTP = document.createElement("p");
  numeroTP.classList.add("tp-numero");
  numeroTP.textContent = "**** **** **** 0000";

  const datosTP = document.createElement("div");
  datosTP.classList.add("tp-datos");

  const nombreTP = document.createElement("span");
  nombreTP.textContent = "NOMBRE APELLIDO";

  const vtoTP = document.createElement("span");
  vtoTP.textContent = "MM/AA";

  datosTP.append(nombreTP, vtoTP);
  tarjetaTexto.append(tituloTP, numeroTP, datosTP);

  tarjetaRight.append(tarjetaTexto);


  // layout general: dos columnas
  const contTarjeta = document.createElement("div");
  contTarjeta.classList.add("tarjeta-layout");
  contTarjeta.append(tarjetaLeft, tarjetaRight);

  // armando grupoTarjeta
  grupoTarjeta.append(tituloTarjeta, contTarjeta);



  // Mensaje de error general
  const mensajeError = document.createElement("p");
  mensajeError.classList.add("texto-centrado");
  mensajeError.style.color = "#c0392b";
  mensajeError.style.marginTop = "0.5rem";

  // Botones
  const pieFormulario = document.createElement("footer");
  pieFormulario.classList.add("carrito-footer");

  const botonCancelar = document.createElement("button");
  botonCancelar.type = "button";
  botonCancelar.classList.add("btn-vaciar");
  botonCancelar.textContent = "Cancelar";

  // Cancelar  se cierra el checkout y se puede seguir modificando el carrito
  botonCancelar.addEventListener("click", () => ventanaModal.close());

  const botonConfirmar = document.createElement("button");
  botonConfirmar.type = "submit";
  botonConfirmar.classList.add("btn-pagar");
  botonConfirmar.textContent = "Confirmar compra";

  pieFormulario.append(botonCancelar, botonConfirmar);

  // Mostrar / ocultar cuotas según método elegido
  selectMetodo.addEventListener("change", () => {

    //  TRANSFERENCIA
    if (selectMetodo.value === "transferencia") {
      mensajeTransferencia.classList.remove("oculto");
    } else {
      mensajeTransferencia.classList.add("oculto");
    }


    if (selectMetodo.value === "tarjeta") {
      grupoCuotas.style.display = "block";
      selectCuotas.required = true;

      grupoTarjeta.style.display = "block";
      campoNumero.input.required = true;
      campoNombreTarj.input.required = true;
      campoVto.input.required = true;
      campoCvv.input.required = true;

      //  mostrar/actualizar resumen cuando es tarjeta
      actualizarResumenCuotas();
    } else {
      grupoCuotas.style.display = "none";
      selectCuotas.required = false;
      selectCuotas.value = "";

      grupoTarjeta.style.display = "none";
      campoNumero.input.required = false;
      campoNombreTarj.input.required = false;
      campoVto.input.required = false;
      campoCvv.input.required = false;

      campoNumero.input.value = "";
      campoNombreTarj.input.value = "";
      campoVto.input.value = "";
      campoCvv.input.value = "";

      //  ocultar/limpiar resumen cuando NO es tarjeta
      actualizarResumenCuotas();
    }


  });



  // Validación DOM + destacar campos con error
  formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    mensajeError.textContent = "";

   const camposObligatorios = [
  campoNombre.input,
  campoTelefono.input,
  campoEmail.input,
  campoCalle.input,
  campoAltura.input,
  campoCP.input,
  campoCiudad.input,
  campoFecha.input,
  selectMetodo
];


    if (selectMetodo.value === "tarjeta") {
      camposObligatorios.push(
        campoNumero.input,
        campoNombreTarj.input,
        campoVto.input,   
        campoCvv.input,
        selectCuotas
      );
    }

    let hayError = false;

camposObligatorios.forEach((campo) => {
  let valorValido = true;

  if (campo.tagName === "SELECT") {
    valorValido = campo.value !== "";
  } else {
    valorValido = campo.value.trim() !== "";
  }

  if (!valorValido) {
    campo.classList.add("campo-error");
    hayError = true;
  } else {
    campo.classList.remove("campo-error");
  }
});


    if (hayError) {
      mensajeError.textContent =
        "Por favor, completá los campos obligatorios marcados en rojo.";
      return;
    }

    //  OK: finaliza compra
    vaciarCarrito();

    // mostrar mensaje final cuando el modal ya cerró
    ventanaModal.addEventListener(
  "close",
  () => {
    mostrarMensajeFinalCompra();
  },
  { once: true }
);


    ventanaModal.close();
  });


  // Armado final del formulario
formulario.append(
  campoNombre.grupo,

  filaTelefonoEmail,   

  filaCalleAltura,
  filaCPCiudad,

  campoFecha.grupo,
  grupoMetodo,
  mensajeTransferencia,
  grupoCuotas,
  resumenCuotas,
  grupoTarjeta,
  mensajeError,
  pieFormulario
);



  contenedor.append(botonCerrar, titulo, formulario);
  ventanaModal.append(contenedor);
  contenedorModal.append(ventanaModal);

  ventanaModal.showModal();
  ventanaModal.addEventListener("close", () => ventanaModal.remove());
}


// ===================== INICIO =====================
function iniciarAplicacion() {
  inicializarFiltroCategorias();
  actualizarMiniCarrito();
  botonVerCarrito.addEventListener("click", mostrarCarrito);
}



// Al usar "defer" en el script, el DOM ya está listo
iniciarAplicacion();
