"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // =========================================================================
    // 1. CATÁLOGO DE PRODUCTOS DE LA TIENDA
    // =========================================================================
    const catalogoProductos = [
        { id: 1, nombre: "ASUS ROG Strix GA15", categoria: "Computadoras", marca: "ASUS", precio: 1450.00, icono: "💻", desc: "PC Gamer Ryzen 7, RTX 4060, 16GB RAM, 1TB NVMe." },
        { id: 2, nombre: "Lenovo Legion Pro 5", categoria: "Computadoras", marca: "Lenovo", precio: 1680.00, icono: "💻", desc: "Laptop Gaming 16'' 165Hz, Core i7, RTX 4070." },
        { id: 3, nombre: "MSI Katana 15", categoria: "Computadoras", marca: "MSI", precio: 1190.00, icono: "💻", desc: "Laptop portátil de alto rendimiento con refrigeración Cooler Boost 5." },
        { id: 4, nombre: "LG UltraGear 27GP850", categoria: "Monitores", marca: "LG", precio: 380.00, icono: "🖥️", desc: "Monitor Nano IPS 27'' QHD, 165Hz (OC 180Hz), 1ms." },
        { id: 5, nombre: "ASUS ROG Swift PG27AQDP", categoria: "Monitores", marca: "ASUS", precio: 890.00, icono: "🖥️", desc: "Panel OLED competitivo de 27'' ultra rápido para eSports." },
        { id: 6, nombre: "AOC Q27G4X", categoria: "Monitores", marca: "AOC", precio: 260.00, icono: "🖥️", desc: "Monitor Fast IPS QHD 180Hz con soporte ergonómico." },
        { id: 7, nombre: "Razer BlackWidow V4 Pro", categoria: "Teclados", marca: "Razer", precio: 229.00, icono: "⌨️", desc: "Teclado mecánico RGB con dial de comandos y reposamuñecas." },
        { id: 8, nombre: "Logitech G915 LIGHTSPEED", categoria: "Teclados", marca: "Logitech", precio: 210.00, icono: "⌨️", desc: "Teclado mecánico inalámbrico de perfil bajo." },
        { id: 9, nombre: "HyperX Alloy Origins", categoria: "Teclados", marca: "HyperX", precio: 109.00, icono: "⌨️", desc: "Cuerpo de aluminio aeronáutico con switches mecánicos HyperX." },
        { id: 10, nombre: "Logitech G PRO X SUPERLIGHT 2", categoria: "Mouse", marca: "Logitech", precio: 159.00, icono: "🖱️", desc: "Mouse inalámbrico ultraligero de 60g con sensor HERO 2." },
        { id: 11, nombre: "Razer Basilisk V3 Pro", categoria: "Mouse", marca: "Razer", precio: 149.00, icono: "🖱️", desc: "Mouse ergonómico personalizable con rueda HyperScroll." },
        { id: 12, nombre: "HyperX Cloud III", categoria: "Audífonos", marca: "HyperX", precio: 99.00, icono: "🎧", desc: "Audio espacial DTS Headphone:X y micrófono con cancelación de ruido." },
        { id: 13, nombre: "SteelSeries Arctis Nova Pro", categoria: "Audífonos", marca: "SteelSeries", precio: 349.00, icono: "🎧", desc: "Sistema inalámbrico dual con cancelación activa de ruido." },
        { id: 14, nombre: "ASUS ROG Rapture GT-AXE16000", categoria: "Routers", marca: "ASUS", precio: 599.00, icono: "🌐", desc: "Router Gaming Wi-Fi 6E Quad-Band con aceleración de paquetes." },
        { id: 15, nombre: "TP-Link Archer AXE75", categoria: "Routers", marca: "TP-Link", precio: 179.00, icono: "🌐", desc: "Router Tri-Band Gigabit Wi-Fi 6E de baja latencia." },
        { id: 16, nombre: "Licencia Odoo Inventario ERP", categoria: "Software", marca: "Odoo", precio: 299.00, icono: "📊", desc: "Solución empresarial anual para trazabilidad y control de stock." }
    ];

    // =========================================================================
    // 2. SISTEMA DE NAVEGACIÓN POR PESTAÑAS (SINGLE PAGE APP)
    // =========================================================================
    const vistas = document.querySelectorAll(".vista-seccion");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-tab-trigger");

    function cambiarPestana(idVista) {
        vistas.forEach(vista => {
            vista.classList.toggle("d-none", vista.id !== idVista);
        });

        navLinks.forEach(link => {
            link.classList.toggle("active", link.dataset.target === idVista);
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll(".nav-tab-trigger").forEach(trigger => {
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            const destino = trigger.dataset.target;
            if (destino) {
                cambiarPestana(destino);
                // Cerrar menú móvil si está abierto
                const navbarCollapse = document.getElementById("navbarNav");
                if (navbarCollapse && navbarCollapse.classList.contains("show")) {
                    bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
                }
            }
        });
    });

    // Acceso rápido desde tarjetas de categoría en Inicio
    document.querySelectorAll(".categoria-card").forEach(card => {
        card.addEventListener("click", () => {
            const cat = card.dataset.categoria;
            const filtroCategoria = document.getElementById("filtroCategoria");
            if (filtroCategoria) filtroCategoria.value = cat;
            cambiarPestana("vista-tienda");
            renderizarProductos();
        });
    });

    // =========================================================================
    // 3. GESTIÓN DE USUARIOS (REGISTRO PERSONA/EMPRESA Y LOGIN)
    // =========================================================================
    const usuariosBase = [
        { correo: "hairon@reyes.com", password: "GameT.11", nombre: "Hairon Reyes", tipo: "Persona" },
        { correo: "enjee@vargas.com", password: "GameT.11", nombre: "Enjee De Vargas", tipo: "Persona" },
        { correo: "joendy@genao.com", password: "GameT.11", nombre: "Joendy Genao", tipo: "Persona" }
    ];

    function obtenerUsuarios() {
        const guardados = JSON.parse(localStorage.getItem("gamertech_usuarios")) || [];
        return [...usuariosBase, ...guardados];
    }

    function obtenerUsuarioActivo() {
        return JSON.parse(localStorage.getItem("gamertech_sesion")) || null;
    }

    // Cambiar etiqueta según Persona o Empresa en el registro
    const radiosTipo = document.querySelectorAll('input[name="tipoCuenta"]');
    const labelRegNombre = document.getElementById("labelRegNombre");
    const inputRegNombre = document.getElementById("regNombre");

    radiosTipo.forEach(radio => {
        radio.addEventListener("change", (e) => {
            if (e.target.value === "Empresa") {
                labelRegNombre.textContent = "Nombre de la Empresa / Razón Social";
                inputRegNombre.placeholder = "Ej. Tech Solutions SRL";
            } else {
                labelRegNombre.textContent = "Nombre completo";
                inputRegNombre.placeholder = "Ej. Carlos Méndez";
            }
        });
    });

    // Abrir modal en la pestaña solicitada (Login o Registro)
    const modalAuthEl = document.getElementById("modalAuth");
    const modalAuth = modalAuthEl ? new bootstrap.Modal(modalAuthEl) : null;

    if (modalAuthEl) {
        modalAuthEl.addEventListener("show.bs.modal", (event) => {
            const boton = event.relatedTarget;
            if (boton && boton.dataset.authTab === "registro") {
                document.getElementById("tab-registro-btn")?.click();
            } else {
                document.getElementById("tab-login-btn")?.click();
            }
        });
    }

    // Registro de nuevo usuario
    const formRegistro = document.getElementById("formRegistro");
    if (formRegistro) {
        formRegistro.addEventListener("submit", (e) => {
            e.preventDefault();
            const tipo = document.querySelector('input[name="tipoCuenta"]:checked').value;
            const nombre = document.getElementById("regNombre").value.trim();
            const correo = document.getElementById("regCorreo").value.trim().toLowerCase();
            const password = document.getElementById("regPassword").value;
            const msg = document.getElementById("mensajeRegistroGlobal");

            if (nombre.length < 3) {
                msg.className = "small text-danger fw-semibold mb-2";
                msg.textContent = "Ingresa un nombre válido (mínimo 3 caracteres).";
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
                msg.className = "small text-danger fw-semibold mb-2";
                msg.textContent = "Ingresa un correo electrónico válido.";
                return;
            }
            if (password.length < 6) {
                msg.className = "small text-danger fw-semibold mb-2";
                msg.textContent = "La contraseña debe tener al menos 6 caracteres.";
                return;
            }

            const todos = obtenerUsuarios();
            if (todos.some(u => u.correo === correo)) {
                msg.className = "small text-danger fw-semibold mb-2";
                msg.textContent = "Este correo ya está registrado. Inicia sesión.";
                return;
            }

            const nuevosGuardados = JSON.parse(localStorage.getItem("gamertech_usuarios")) || [];
            const nuevoUsuario = { nombre, correo, password, tipo };
            nuevosGuardados.push(nuevoUsuario);
            localStorage.setItem("gamertech_usuarios", JSON.stringify(nuevosGuardados));

            // Iniciar sesión automáticamente tras registrarse
            localStorage.setItem("gamertech_sesion", JSON.stringify(nuevoUsuario));
            formRegistro.reset();
            msg.textContent = "";
            modalAuth?.hide();
            actualizarEstadoSesionUI();
            mostrarNotificacion("¡Cuenta Creada!", `Bienvenido/a ${nombre} (${tipo}). Ya puedes agregar productos a tu carrito.`);
        });
    }

    // Inicio de sesión
    const formLogin = document.getElementById("formLogin");
    if (formLogin) {
        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();
            const correo = document.getElementById("loginCorreo").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;
            const msg = document.getElementById("mensajeLoginGlobal");

            const usuario = obtenerUsuarios().find(u => u.correo === correo && u.password === password);

            if (usuario) {
                msg.textContent = "";
                localStorage.setItem("gamertech_sesion", JSON.stringify(usuario));
                formLogin.reset();
                modalAuth?.hide();
                actualizarEstadoSesionUI();
            } else {
                msg.textContent = "Correo o contraseña incorrectos.";
            }
        });
    }

    // Cerrar sesión
    document.getElementById("btnCerrarSesion")?.addEventListener("click", () => {
        localStorage.removeItem("gamertech_sesion");
        actualizarEstadoSesionUI();
    });

    function actualizarEstadoSesionUI() {
        const usuario = obtenerUsuarioActivo();
        const controlesInvitado = document.getElementById("controlesInvitado");
        const controlesUsuario = document.getElementById("controlesUsuario");
        const saludoUsuario = document.getElementById("saludoUsuario");
        const avisoRegistroTienda = document.getElementById("avisoRegistroTienda");
        const btnHeroRegistro = document.getElementById("btnHeroRegistro");

        if (usuario) {
            controlesInvitado?.classList.add("d-none");
            controlesUsuario?.classList.remove("d-none");
            controlesUsuario?.classList.add("d-flex");
            if (saludoUsuario) {
                const icono = usuario.tipo === "Empresa" ? "🏢" : "👤";
                saludoUsuario.textContent = `${icono} ${usuario.nombre}`;
            }
            avisoRegistroTienda?.classList.add("d-none");
            btnHeroRegistro?.classList.add("d-none");
        } else {
            controlesInvitado?.classList.remove("d-none");
            controlesUsuario?.classList.add("d-none");
            controlesUsuario?.classList.remove("d-flex");
            avisoRegistroTienda?.classList.remove("d-none");
            btnHeroRegistro?.classList.remove("d-none");
        }

        renderizarProductos();
        renderizarCarrito();
    }

    // =========================================================================
    // 4. RENDERIZADO DE TIENDA Y CARRITO DE COMPRAS
    // =========================================================================
    const gridProductos = document.getElementById("gridProductos");
    const buscadorTienda = document.getElementById("buscadorTienda");
    const filtroCategoria = document.getElementById("filtroCategoria");
    const sinResultadosTienda = document.getElementById("sinResultadosTienda");

    function renderizarProductos() {
        if (!gridProductos) return;
        const texto = (buscadorTienda?.value || "").trim().toLowerCase();
        const categoria = filtroCategoria?.value || "todas";
        const usuario = obtenerUsuarioActivo();

        const filtrados = catalogoProductos.filter(prod => {
            const coincideCat = categoria === "todas" || prod.categoria === categoria;
            const coincideTexto = prod.nombre.toLowerCase().includes(texto) ||
                                  prod.marca.toLowerCase().includes(texto) ||
                                  prod.desc.toLowerCase().includes(texto);
            return coincideCat && coincideTexto;
        });

        gridProductos.innerHTML = "";
        sinResultadosTienda?.classList.toggle("d-none", filtrados.length > 0);

        filtrados.forEach(prod => {
            const col = document.createElement("div");
            col.className = "col-sm-6 col-lg-3";

            const botonAccion = usuario
                ? `<button type="button" class="btn btn-info text-dark fw-semibold w-100 btn-agregar-carrito" data-id="${prod.id}">
                        🛒 Agregar al Carrito
                   </button>`
                : `<button type="button" class="btn btn-outline-info w-100 btn-requiere-login">
                        🔒 Inicia sesión para comprar
                   </button>`;

            col.innerHTML = `
                <div class="card h-100 producto-card text-light p-3 d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-dark border border-secondary text-info">${prod.categoria}</span>
                        <span class="small text-secondary fw-semibold">${prod.marca}</span>
                    </div>
                    <div class="text-center my-3 display-4">${prod.icono}</div>
                    <h3 class="h6 text-white fw-bold">${prod.nombre}</h3>
                    <p class="small text-secondary flex-grow-1">${prod.desc}</p>
                    <div class="mt-2 pt-2 border-top border-secondary">
                        <div class="fs-5 fw-bold text-info mb-2">$${prod.precio.toFixed(2)}</div>
                        ${botonAccion}
                    </div>
                </div>
            `;
            gridProductos.appendChild(col);
        });

        // Eventos para botones de agregar o solicitar login
        document.querySelectorAll(".btn-agregar-carrito").forEach(btn => {
            btn.addEventListener("click", () => {
                const idProd = parseInt(btn.dataset.id, 10);
                agregarAlCarrito(idProd);
            });
        });

        document.querySelectorAll(".btn-requiere-login").forEach(btn => {
            btn.addEventListener("click", () => {
                modalAuth?.show();
            });
        });
    }

    buscadorTienda?.addEventListener("input", renderizarProductos);
    filtroCategoria?.addEventListener("change", renderizarProductos);

    // Lógica del Carrito en LocalStorage (vinculado por usuario)
    function obtenerClaveCarrito() {
        const usuario = obtenerUsuarioActivo();
        return usuario ? `gamertech_carrito_${usuario.correo}` : null;
    }

    function obtenerCarrito() {
        const clave = obtenerClaveCarrito();
        if (!clave) return [];
        return JSON.parse(localStorage.getItem(clave)) || [];
    }

    function guardarCarrito(carrito) {
        const clave = obtenerClaveCarrito();
        if (!clave) return;
        localStorage.setItem(clave, JSON.stringify(carrito));
        renderizarCarrito();
    }

    function agregarAlCarrito(idProducto) {
        const usuario = obtenerUsuarioActivo();
        if (!usuario) {
            modalAuth?.show();
            return;
        }

        const producto = catalogoProductos.find(p => p.id === idProducto);
        if (!producto) return;

        const carrito = obtenerCarrito();
        const existente = carrito.find(item => item.id === idProducto);

        if (existente) {
            existente.cantidad += 1;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }

        guardarCarrito(carrito);
    }

    function cambiarCantidadCarrito(idProducto, delta) {
        let carrito = obtenerCarrito();
        const item = carrito.find(i => i.id === idProducto);
        if (!item) return;

        item.cantidad += delta;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(i => i.id !== idProducto);
        }
        guardarCarrito(carrito);
    }

    function renderizarCarrito() {
        const usuario = obtenerUsuarioActivo();
        const listaCarrito = document.getElementById("listaCarrito");
        const resumenCarrito = document.getElementById("resumenCarrito");
        const contadorCarrito = document.getElementById("contadorCarrito");
        const totalItemsEl = document.getElementById("carritoTotalItems");
        const totalPrecioEl = document.getElementById("carritoTotalPrecio");

        if (!listaCarrito) return;

        if (!usuario) {
            contadorCarrito.textContent = "0";
            resumenCarrito?.classList.add("d-none");
            listaCarrito.innerHTML = `
                <div class="text-center py-5">
                    <div class="fs-1 mb-2">🔒</div>
                    <p class="text-secondary">Inicia sesión o regístrate para ver y gestionar tu carrito de compras.</p>
                    <button type="button" class="btn btn-info text-dark fw-semibold btn-sm" data-bs-dismiss="offcanvas" data-bs-toggle="modal" data-bs-target="#modalAuth">
                        Acceder a mi cuenta
                    </button>
                </div>
            `;
            return;
        }

        const carrito = obtenerCarrito();
        const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        const totalMonto = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

        contadorCarrito.textContent = totalUnidades;

        if (carrito.length === 0) {
            resumenCarrito?.classList.add("d-none");
            listaCarrito.innerHTML = `
                <div class="text-center py-5">
                    <div class="fs-1 mb-2">🛒</div>
                    <p class="text-secondary">Tu carrito está vacío.</p>
                    <button type="button" class="btn btn-outline-info btn-sm nav-tab-trigger" data-bs-dismiss="offcanvas" data-target="vista-tienda">
                        Ir al Catálogo
                    </button>
                </div>
            `;
            listaCarrito.querySelector(".nav-tab-trigger")?.addEventListener("click", () => cambiarPestana("vista-tienda"));
            return;
        }

        resumenCarrito?.classList.remove("d-none");
        totalItemsEl.textContent = totalUnidades;
        totalPrecioEl.textContent = `$${totalMonto.toFixed(2)}`;

        listaCarrito.innerHTML = carrito.map(item => `
            <div class="p-3 mb-2 bg-slate rounded-3 border border-secondary">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h6 class="text-white mb-1">${item.icono} ${item.nombre}</h6>
                        <small class="text-info fw-semibold">$${item.precio.toFixed(2)} c/u</small>
                    </div>
                    <button type="button" class="btn btn-sm text-danger fw-bold btn-eliminar-item" data-id="${item.id}" title="Eliminar">✕</button>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-2 pt-2 border-top border-secondary">
                    <div class="btn-group btn-group-sm">
                        <button type="button" class="btn btn-outline-secondary text-light btn-restar" data-id="${item.id}">-</button>
                        <span class="btn btn-dark disabled text-light fw-bold">${item.cantidad}</span>
                        <button type="button" class="btn btn-outline-secondary text-light btn-sumar" data-id="${item.id}">+</button>
                    </div>
                    <span class="fw-bold text-light">$${(item.precio * item.cantidad).toFixed(2)}</span>
                </div>
            </div>
        `).join("");

        listaCarrito.querySelectorAll(".btn-sumar").forEach(b => b.addEventListener("click", () => cambiarCantidadCarrito(parseInt(b.dataset.id, 10), 1)));
        listaCarrito.querySelectorAll(".btn-restar").forEach(b => b.addEventListener("click", () => cambiarCantidadCarrito(parseInt(b.dataset.id, 10), -1)));
        listaCarrito.querySelectorAll(".btn-eliminar-item").forEach(b => b.addEventListener("click", () => cambiarCantidadCarrito(parseInt(b.dataset.id, 10), -9999)));
    }

    document.getElementById("btnVaciarCarrito")?.addEventListener("click", () => {
        guardarCarrito([]);
    });

    document.getElementById("btnProcesarPedido")?.addEventListener("click", () => {
        const usuario = obtenerUsuarioActivo();
        const carrito = obtenerCarrito();
        if (!usuario || carrito.length === 0) return;

        const total = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
        guardarCarrito([]);

        const offcanvasEl = document.getElementById("offcanvasCarrito");
        bootstrap.Offcanvas.getInstance(offcanvasEl)?.hide();

        mostrarNotificacion(
            "¡Solicitud de Compra Registrada!",
            `Gracias, ${usuario.nombre}. Tu pedido por un total de $${total.toFixed(2)} ha sido registrado en el portal de GamerTech Distribución.`
        );
    });

    // =========================================================================
    // 5. VALIDACIÓN DEL FORMULARIO DE CONTACTO Y NOTIFICACIONES
    // =========================================================================
    const modalNotificacionEl = document.getElementById("modalNotificacion");
    const modalNotificacion = modalNotificacionEl ? new bootstrap.Modal(modalNotificacionEl) : null;

    function mostrarNotificacion(titulo, mensaje) {
        document.getElementById("tituloNotificacion").textContent = titulo;
        document.getElementById("textoNotificacion").textContent = mensaje;
        modalNotificacion?.show();
    }

    const formulario = document.getElementById("formContacto");
    const resultadoFormulario = document.getElementById("resultadoFormulario");

    function mostrarError(campo, idError, texto) {
        const elementoError = document.getElementById(idError);
        if (elementoError) elementoError.textContent = texto;
        campo.classList.toggle("invalido", Boolean(texto));
        campo.classList.toggle("valido", !texto && campo.value.trim() !== "");
    }

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();
            const nombre = document.getElementById("nombre");
            const correo = document.getElementById("correo");
            const telefono = document.getElementById("telefono");
            const motivo = document.getElementById("motivo");
            const mensaje = document.getElementById("mensaje");
            let correcto = true;

            if (nombre.value.trim().length < 3) {
                mostrarError(nombre, "errorNombre", "Escribe un nombre de al menos 3 caracteres.");
                correcto = false;
            } else {
                mostrarError(nombre, "errorNombre", "");
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.value.trim())) {
                mostrarError(correo, "errorCorreo", "Introduce un correo válido.");
                correcto = false;
            } else {
                mostrarError(correo, "errorCorreo", "");
            }

            if (!/^\d{10}$/.test(telefono.value.replace(/\D/g, ""))) {
                mostrarError(telefono, "errorTelefono", "El teléfono debe contener 10 dígitos.");
                correcto = false;
            } else {
                mostrarError(telefono, "errorTelefono", "");
            }

            if (motivo.value === "") {
                mostrarError(motivo, "errorMotivo", "Selecciona el motivo del mensaje.");
                correcto = false;
            } else {
                mostrarError(motivo, "errorMotivo", "");
            }

            if (mensaje.value.trim().length < 10) {
                mostrarError(mensaje, "errorMensaje", "El mensaje debe tener al menos 10 caracteres.");
                correcto = false;
            } else {
                mostrarError(mensaje, "errorMensaje", "");
            }

            if (correcto) {
                formulario.reset();
                formulario.querySelectorAll("input, select, textarea").forEach(c => c.classList.remove("valido", "invalido"));
                resultadoFormulario.textContent = "";
                mostrarNotificacion("¡Consulta Enviada!", "Tu mensaje ha sido recibido por el equipo comercial de GamerTech Distribución.");
            } else {
                resultadoFormulario.textContent = "Revisa los campos señalados antes de continuar.";
                resultadoFormulario.style.color = "#fca5a5";
            }
        });
    }

    // Inicializar estado de la aplicación
    actualizarEstadoSesionUI();
});
