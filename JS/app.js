// ==========================================
// HAPPY PETS - app.js
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // UTILIDAD: clave de carrito según sesión
  // ==========================================
  function claveCarrito() {
    const sesion = JSON.parse(localStorage.getItem("sesionActiva"));
    return sesion ? `carrito_${sesion.email}` : "carrito_invitado";
  }

  let carrito = JSON.parse(localStorage.getItem(claveCarrito())) || [];

  // ==========================================
  // 1. CARRITO - Funciones base
  // ==========================================
  function guardarCarrito() {
    localStorage.setItem(claveCarrito(), JSON.stringify(carrito));
  }

  function actualizarContador() {
    const icono = document.getElementById("contador-carrito");
    if (icono) {
      const total = carrito.reduce((acc, p) => acc + (p.cantidad || 1), 0);
      icono.textContent = total;
    }
  }

  function mostrarNotificacion(mensaje) {
    const alerta = document.getElementById("notificacion-carrito");
    if (!alerta) return;
    alerta.textContent = mensaje;
    alerta.classList.add("mostrar");
    setTimeout(() => alerta.classList.remove("mostrar"), 2500);
  }

  // Agregar al carrito
  document.querySelectorAll(".agregar-carrito").forEach(btn => {
    btn.addEventListener("click", () => {
      const nombre = btn.dataset.nombre;
      const precio = Number(btn.dataset.precio);
      const existente = carrito.find(p => p.nombre === nombre);
      if (existente) {
        existente.cantidad = (existente.cantidad || 1) + 1;
      } else {
        carrito.push({ nombre, precio, cantidad: 1 });
      }
      guardarCarrito();
      actualizarContador();
      mostrarNotificacion(`✅ ${nombre} añadido`);
    });
  });

  actualizarContador();

  // ==========================================
  // 2. BUSCADOR con scroll + highlight
  // ==========================================
  const productosBuscador = [
    { nombre: "Cama Lavable para perro",              url: "perros.html",       data_nombre: "Trixie Cama" },
    { nombre: "Shampoo insecticida CanAmor",           url: "perros.html",       data_nombre: "CanAmor Shampoo Insecticida" },
    { nombre: "Shampoo Petys repelente pulgas",        url: "perros.html",       data_nombre: "Petys Shampoo repelente" },
    { nombre: "Dog Chow Cachorro Mediano",             url: "perros.html",       data_nombre: "Dog Chow Cachorro" },
    { nombre: "Arnés Zeedog Glitch",                  url: "perros.html",       data_nombre: "Zeedog Glitch" },
    { nombre: "NexGard Antipulgas perros",             url: "perros.html",       data_nombre: "NexGard Antipulgas" },
    { nombre: "Comedero Duo Feed perros",              url: "perros.html",       data_nombre: "Comedero Duo Feed" },
    { nombre: "KONG Mordedor Rellenable",              url: "perros.html",       data_nombre: "KONG Mordedor" },
    { nombre: "Cepillo Ferplast doble función",        url: "perros.html",       data_nombre: "Ferplast Cepillo" },
    { nombre: "Nature's Miracle elimina olores perro", url: "perros.html",       data_nombre: "Nature's Miracle Eliminador" },
    { nombre: "Galgocal antiparasitario",              url: "perros.html",       data_nombre: "Galgocal" },
    { nombre: "Juguete para perro",                    url: "perros.html",       data_nombre: "Juguete para Perro" },
    { nombre: "Whiskas comida húmeda gato",            url: "gatos.html",        data_nombre: "Whiskas alimento" },
    { nombre: "Churu Snack gatos",                     url: "gatos.html",        data_nombre: "Churu gatos" },
    { nombre: "Dentalife snack dental gatos",          url: "gatos.html",        data_nombre: "Purina Dentalife Gato" },
    { nombre: "Antiparasitario Broadline gatos",       url: "gatos.html",        data_nombre: "Antiparasitario Broadline" },
    { nombre: "Baño en seco gatos",                    url: "gatos.html",        data_nombre: "Canamor Talco" },
    { nombre: "Cepillo con botón gato",                url: "gatos.html",        data_nombre: "Furminator" },
    { nombre: "Comedero gatos",                        url: "gatos.html",        data_nombre: "Comedero Para Gato" },
    { nombre: "Purina Cat Chow",                       url: "gatos.html",        data_nombre: "Purina Cat Chow" },
    { nombre: "Hill's control de peso gato",           url: "gatos.html",        data_nombre: "Hills Pd" },
    { nombre: "Nutrecat salmón",                       url: "gatos.html",        data_nombre: "Nutrecat" },
    { nombre: "Shampoo CanAmor gato",                  url: "higiene.html",      data_nombre: "CanAmor" },
    { nombre: "Paños húmedos Petys",                   url: "higiene.html",      data_nombre: "Petys" },
    { nombre: "Meloxicam medicamento",                 url: "medicamentos.html", data_nombre: "Meloxicam" },
    { nombre: "NexGard gatos medicamento",             url: "medicamentos.html", data_nombre: "NexGard" },
    { nombre: "Snacks Chunky gomas",                   url: "snacks.html",       data_nombre: "Chunky" },
    { nombre: "7 Vidas snack cremoso",                 url: "snacks.html",       data_nombre: "7 Vidas" },
    { nombre: "Fancy Feast snack gatos",               url: "snacks.html",       data_nombre: "Fancy Feast" },
    { nombre: "Agility Gold premios",                  url: "snacks.html",       data_nombre: "Agility Gold" },
  ];

  const searchInput  = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = "";
      if (query.length < 2) { searchResults.style.display = "none"; return; }

      const encontrados = productosBuscador.filter(p =>
        p.nombre.toLowerCase().includes(query)
      );
      if (!encontrados.length) { searchResults.style.display = "none"; return; }

      encontrados.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p.nombre;
        li.addEventListener("click", () => {
          // Guarda el término de búsqueda para que la página destino pueda hacer scroll+highlight
          sessionStorage.setItem("busqueda_highlight", p.data_nombre);
          window.location.href = p.url;
        });
        searchResults.appendChild(li);
      });
      searchResults.style.display = "block";
    });

    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = "none";
      }
    });
  }

  // ==========================================
  // 2b. HIGHLIGHT en página destino
  // ==========================================
  const terminoBusqueda = sessionStorage.getItem("busqueda_highlight");
  if (terminoBusqueda) {
    sessionStorage.removeItem("busqueda_highlight");

    // Espera un tick para que el DOM esté listo
    setTimeout(() => {
      const cards = document.querySelectorAll(".card");
      let cardEncontrada = null;

      cards.forEach(card => {
        const titulo = card.querySelector("h3");
        const boton  = card.querySelector(".agregar-carrito");
        const nombreBoton = boton ? boton.dataset.nombre || "" : "";
        const texto  = (titulo ? titulo.textContent : "") + " " + nombreBoton;

        if (texto.toLowerCase().includes(terminoBusqueda.toLowerCase())) {
          if (!cardEncontrada) cardEncontrada = card;
        }
      });

      if (cardEncontrada) {
        // Scroll suave hasta la card
        cardEncontrada.scrollIntoView({ behavior: "smooth", block: "center" });
        // Añadir clase de highlight (animación CSS)
        cardEncontrada.classList.add("card-highlight");
        setTimeout(() => cardEncontrada.classList.remove("card-highlight"), 3000);
      }
    }, 120);
  }

  // ==========================================
  // 3. FILTROS (perros.html, gatos.html, etc.)
  // ==========================================
  const filtros    = document.querySelectorAll(".sidebar-filtros input");
  const productos  = document.querySelectorAll(".grid-productos .card");
  const btnReiniciar = document.getElementById("btn-reiniciar");

  if (filtros.length > 0 && productos.length > 0) {

    function filtrarProductos() {
      const categoriasChecked = Array.from(
        document.querySelectorAll(".filtro-categoria:checked")
      ).map(cb => cb.value.toLowerCase());

      const etapaChecked = document.querySelector(".filtro-etapa:checked");
      const etapaVal = etapaChecked ? etapaChecked.value.toLowerCase() : null;

      const precioChecked = document.querySelector(".filtro-precio:checked");
      const precioVal = precioChecked ? precioChecked.value : null;

      const marcasChecked = Array.from(
        document.querySelectorAll(".filtro-marca:checked")
      ).map(cb => cb.value.toLowerCase());

      productos.forEach(card => {
        const catCard    = (card.dataset.categoria || "").toLowerCase();
        const etapaCard  = (card.dataset.etapa || "").toLowerCase();
        const precioCard = parseInt(card.dataset.precio) || 0;
        const marcaCard  = (card.dataset.marca || "").toLowerCase().trim();

        let mostrar = true;

        if (categoriasChecked.length > 0 && !categoriasChecked.includes(catCard)) mostrar = false;

        if (etapaVal && etapaCard !== etapaVal && etapaCard !== "todas" && etapaCard !== "") mostrar = false;

        if (precioVal) {
          if (precioVal === "0-30000"      && precioCard > 30000) mostrar = false;
          if (precioVal === "30000-80000"  && (precioCard <= 30000 || precioCard > 80000)) mostrar = false;
          if (precioVal === "80000+"       && precioCard <= 80000) mostrar = false;
        }

        if (marcasChecked.length > 0 && !marcasChecked.includes(marcaCard)) mostrar = false;

        card.style.display = mostrar ? "" : "none";
      });
    }

    filtros.forEach(f => f.addEventListener("change", filtrarProductos));

    if (btnReiniciar) {
      btnReiniciar.addEventListener("click", () => {
        filtros.forEach(f => (f.checked = false));
        productos.forEach(p => (p.style.display = ""));
      });
    }
  }

  // ==========================================
  // 4. PÁGINA CARRITO (carrito.html)
  // ==========================================
  const contenedorCarrito = document.getElementById("carrito-items");
  const totalSpan  = document.getElementById("total");
  const btnVaciar  = document.getElementById("vaciarCarrito");

  if (contenedorCarrito) {
    function renderizarCarrito() {
      contenedorCarrito.innerHTML = "";
      let total = 0;

      if (carrito.length === 0) {
        contenedorCarrito.innerHTML = `
          <div class="carrito-vacio">
            <p>🛒 Tu carrito está vacío.</p>
            <a href="index.html" class="btn">Seguir comprando</a>
          </div>`;
        if (totalSpan) totalSpan.textContent = "0";
        return;
      }

      carrito.forEach((prod, index) => {
        const cantidad = prod.cantidad || 1;
        const subtotal = prod.precio * cantidad;
        total += subtotal;

        const itemDiv = document.createElement("div");
        itemDiv.classList.add("item-carrito");
        itemDiv.innerHTML = `
          <span class="item-nombre">${prod.nombre}</span>
          <div class="item-controles">
            <button class="btn-cantidad" data-action="menos" data-index="${index}">−</button>
            <span class="item-cantidad">${cantidad}</span>
            <button class="btn-cantidad" data-action="mas" data-index="${index}">+</button>
          </div>
          <span class="item-precio">$${subtotal.toLocaleString("es-CO")}</span>
          <button class="eliminar" data-index="${index}">❌</button>
        `;
        contenedorCarrito.appendChild(itemDiv);
      });

      if (totalSpan) totalSpan.textContent = total.toLocaleString("es-CO");

      document.querySelectorAll(".eliminar").forEach(btn => {
        btn.addEventListener("click", () => {
          carrito.splice(Number(btn.dataset.index), 1);
          guardarCarrito();
          actualizarContador();
          renderizarCarrito();
        });
      });

      document.querySelectorAll(".btn-cantidad").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.index);
          if (btn.dataset.action === "mas") {
            carrito[idx].cantidad = (carrito[idx].cantidad || 1) + 1;
          } else {
            carrito[idx].cantidad = (carrito[idx].cantidad || 1) - 1;
            if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
          }
          guardarCarrito();
          actualizarContador();
          renderizarCarrito();
        });
      });
    }

    renderizarCarrito();

    if (btnVaciar) {
      btnVaciar.addEventListener("click", () => {
        if (confirm("¿Vaciar todo el carrito?")) {
          carrito = [];
          guardarCarrito();
          actualizarContador();
          renderizarCarrito();
        }
      });
    }
  }

  // ==========================================
  // 5. LOGIN - user.html
  // ==========================================
  const formLogin = document.getElementById("formLogin");
  if (formLogin) {
    const sesion = JSON.parse(localStorage.getItem("sesionActiva"));
    if (sesion) mostrarPerfil(sesion);

    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const email    = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;
      const msgError = document.getElementById("loginError");

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const usuario  = usuarios.find(u => u.email === email && u.password === password);

      if (!usuario) {
        msgError.textContent = "❌ Correo o contraseña incorrectos.";
        msgError.style.display = "block";
        return;
      }

      localStorage.setItem("sesionActiva", JSON.stringify(usuario));
      // Recargar carrito para esta cuenta (sin borrar el de invitado)
      carrito = JSON.parse(localStorage.getItem(`carrito_${usuario.email}`)) || [];
      guardarCarrito();
      actualizarContador();
      mostrarPerfil(usuario);
    });
  }

  function mostrarPerfil(usuario) {
    const loginCard  = document.getElementById("loginCard");
    const perfilCard = document.getElementById("perfilCard");
    const perfilNombre = document.getElementById("perfilNombre");
    const perfilEmail  = document.getElementById("perfilEmail");
    if (!loginCard || !perfilCard) return;
    loginCard.style.display  = "none";
    perfilCard.style.display = "block";
    if (perfilNombre) perfilNombre.textContent = usuario.nombre;
    if (perfilEmail)  perfilEmail.textContent  = usuario.email;
  }

  const btnCerrarSesion = document.getElementById("btnCerrarSesion");
  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", () => {
      localStorage.removeItem("sesionActiva");
      // Al cerrar sesión, el carrito de la cuenta se preserva en su clave propia.
      // El carrito activo vuelve al de invitado (puede estar vacío o con sus productos).
      location.reload();
    });
  }

  // Mostrar nombre en header si hay sesión
  const sesionActiva = JSON.parse(localStorage.getItem("sesionActiva"));
  const iconoUser = document.querySelector(".icon-user");
  if (sesionActiva && iconoUser) {
    iconoUser.title = `Hola, ${sesionActiva.nombre}`;
  }

  // ==========================================
  // 6. REGISTRO - registro.html
  // ==========================================
  const formRegistro = document.getElementById("formRegistro");
  if (formRegistro) {
    formRegistro.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre   = document.getElementById("nombre").value.trim();
      const email    = document.getElementById("email").value.trim().toLowerCase();
      const password = document.getElementById("password").value;
      const msgReg   = document.getElementById("registroMsg");

      if (password.length < 6) {
        msgReg.textContent = "❌ La contraseña debe tener al menos 6 caracteres.";
        msgReg.className = "registro-msg error";
        msgReg.style.display = "block";
        return;
      }

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      if (usuarios.find(u => u.email === email)) {
        msgReg.textContent = "❌ Ya existe una cuenta con ese correo.";
        msgReg.className = "registro-msg error";
        msgReg.style.display = "block";
        return;
      }

      usuarios.push({ nombre, email, password });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));

      msgReg.textContent = `✅ ¡Cuenta creada exitosamente! Redirigiendo...`;
      msgReg.className = "registro-msg exito";
      msgReg.style.display = "block";
      setTimeout(() => { window.location.href = "user.html"; }, 1800);
    });
  }

  // ==========================================
  // 7. COPIAR EMAIL (footer)
  // ==========================================
  const emailLink = document.getElementById("emailCopiar");
  if (emailLink) {
    emailLink.addEventListener("click", (e) => {
      e.preventDefault();
      const email = emailLink.dataset.email;
      navigator.clipboard.writeText(email).then(() => {
        mostrarNotificacion("📋 Email copiado al portapapeles");
      }).catch(() => {
        const el = document.createElement("textarea");
        el.value = email;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        mostrarNotificacion("📋 Email copiado al portapapeles");
      });
    });
  }

});
