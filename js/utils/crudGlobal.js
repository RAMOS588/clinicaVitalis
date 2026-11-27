import {
    listarServiciosSupabase,
    crearServicioSupabase,
    actualizarServicioSupabase,
    eliminarServicioSupabase
} from "../services/supabaseService.js";
import { crearServicioPorApi } from "../services/productoService.js";

const FOTOS_RAPIDAS = {
    Consulta: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
    Pediatría: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=800",
    Traumatología: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=800",
    Laboratorio: "https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=800",
    Chequeo: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800"
};

let cacheServiciosSupa = [];

function inyectarEstilosYModal() {
    if (document.getElementById("crud-global-style")) return;

    document.head.insertAdjacentHTML("beforeend", `
        <style id="crud-global-style">
            .fab-nuevo-servicio {
                position: fixed;
                bottom: 24px;
                left: 24px;
                background: linear-gradient(135deg, #0f766e, #0d9488);
                color: white;
                border: none;
                padding: 0.9rem 1.4rem;
                border-radius: 99px;
                font-family: inherit;
                font-weight: 700;
                font-size: 0.95rem;
                cursor: pointer;
                box-shadow: 0 10px 25px rgba(15, 118, 110, 0.4);
                z-index: 9998;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                transition: transform 0.2s, box-shadow 0.2s;
            }
            .fab-nuevo-servicio:hover {
                transform: translateY(-3px) scale(1.02);
                box-shadow: 0 14px 30px rgba(15, 118, 110, 0.5);
            }
            .badge-especialidad {
                display: inline-block;
                align-self: flex-start;
                background: #f0fdfa;
                color: #0f766e;
                border: 1px solid #ccfbf1;
                font-size: 0.75rem;
                font-weight: 700;
                padding: 0.2rem 0.65rem;
                border-radius: 99px;
                margin-bottom: 0.5rem;
            }
            .badge-oferta-tag {
                position: absolute;
                top: 20px;
                right: 20px;
                background: #e11d48;
                color: white;
                font-size: 0.75rem;
                font-weight: 800;
                padding: 0.25rem 0.65rem;
                border-radius: 99px;
                box-shadow: 0 4px 10px rgba(225, 29, 72, 0.35);
            }
            .acciones-admin-card {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 0.5rem;
                margin-top: 0.6rem;
                padding-top: 0.6rem;
                border-top: 1px dashed #e2e8f0;
            }
            .btn-admin-edit {
                background: #e0f2fe !important;
                color: #0369a1 !important;
                border: 1px solid #bae6fd !important;
                margin-top: 0 !important;
            }
            .btn-admin-edit:hover {
                background: #0284c7 !important;
                color: white !important;
            }
            .btn-admin-del {
                background: #ffe4e6 !important;
                color: #be123c !important;
                border: 1px solid #fecdd3 !important;
                margin-top: 0 !important;
            }
            .btn-admin-del:hover {
                background: #e11d48 !important;
                color: white !important;
            }
            .modal-crud-overlay {
                display: none;
                position: fixed;
                inset: 0;
                background: rgba(15, 23, 42, 0.65);
                backdrop-filter: blur(5px);
                z-index: 99999;
                align-items: center;
                justify-content: center;
                padding: 1rem;
            }
            .modal-crud-box {
                background: white;
                border-radius: 20px;
                width: 100%;
                max-width: 520px;
                padding: 1.75rem;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
                animation: modalPop 0.25s ease;
            }
            @keyframes modalPop {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
            }
        </style>
    `);

    // Botón flotante visible en toda la web
    document.body.insertAdjacentHTML("beforeend", `
        <button type="button" class="fab-nuevo-servicio" id="btnFabNuevoServicio">
            <span>➕</span> Añadir Servicio / Evento
        </button>

        <div class="modal-crud-overlay" id="modalCrudGlobal">
            <div class="modal-crud-box">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem;">
                    <h2 id="crudModalTitulo" style="margin:0; font-size:1.35rem;">Nuevo Servicio / Evento</h2>
                    <button type="button" id="btnCerrarCrudModal" style="background:#f1f5f9; border:none; width:34px; height:34px; border-radius:50%; font-size:1.3rem; cursor:pointer; color:#475569;">&times;</button>
                </div>

                <form id="formCrudGlobal" style="display:grid; gap:0.85rem;">
                    <input type="hidden" id="crudSupaId">
                    <input type="hidden" id="crudLegacyId">

                    <div>
                        <label style="font-size:0.82rem; font-weight:700; color:#475569;">Nombre del servicio o campaña</label>
                        <input type="text" id="crudNombre" placeholder="Ej. Campaña Cardiológica / Consulta Dental" required style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px; margin-top:0.25rem;">
                    </div>

                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
                        <div>
                            <label style="font-size:0.82rem; font-weight:700; color:#475569;">Especialidad</label>
                            <input type="text" id="crudEspecialidad" placeholder="Ej. Cardiología" required style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px; margin-top:0.25rem;">
                        </div>
                        <div>
                            <label style="font-size:0.82rem; font-weight:700; color:#475569;">Tipo</label>
                            <select id="crudTipo" style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px; margin-top:0.25rem;">
                                <option value="consulta">Consulta</option>
                                <option value="paquete">Paquete / Campaña</option>
                                <option value="procedimiento">Procedimiento</option>
                            </select>
                        </div>
                    </div>

                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
                        <div>
                            <label style="font-size:0.82rem; font-weight:700; color:#475569;">Precio Normal (S/)</label>
                            <input type="number" step="0.01" id="crudPrecio" placeholder="120.00" required style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px; margin-top:0.25rem;">
                        </div>
                        <div>
                            <label style="font-size:0.82rem; font-weight:700; color:#475569;">Precio Oferta (0 = sin oferta)</label>
                            <input type="number" step="0.01" id="crudOferta" value="0" style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px; margin-top:0.25rem;">
                        </div>
                    </div>

                    <div>
                        <label style="font-size:0.82rem; font-weight:700; color:#475569;">Imagen (URL o elige una rápida)</label>
                        <div style="display:flex; gap:0.4rem; margin:0.3rem 0;">
                            ${Object.entries(FOTOS_RAPIDAS).map(([k, url]) => `
                                <button type="button" class="btn-foto-rapida" data-url="${url}" style="background:#f0fdfa; color:#0f766e; border:1px solid #99f6e4; padding:0.25rem 0.55rem; border-radius:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">${k}</button>
                            `).join("")}
                        </div>
                        <input type="url" id="crudImagen" placeholder="https://..." style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px;">
                    </div>

                    <div>
                        <label style="font-size:0.82rem; font-weight:700; color:#475569;">Descripción</label>
                        <input type="text" id="crudDescripcion" placeholder="Detalle del servicio o campaña médica..." required style="width:100%; padding:0.7rem; border:1.5px solid #cbd5e1; border-radius:10px; margin-top:0.25rem;">
                    </div>

                    <button type="submit" class="btn-primario" id="btnGuardarCrudGlobal" style="width:100%; margin-top:0.5rem;">Guardar Cambios</button>
                </form>
            </div>
        </div>
    `);

    document.getElementById("btnFabNuevoServicio").onclick = () => abrirModalCrud();
    document.getElementById("btnCerrarCrudModal").onclick = () => {
        document.getElementById("modalCrudGlobal").style.display = "none";
    };

    document.querySelectorAll(".btn-foto-rapida").forEach(b => {
        b.onclick = () => { document.getElementById("crudImagen").value = b.dataset.url; };
    });

    document.getElementById("formCrudGlobal").addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = document.getElementById("btnGuardarCrudGlobal");
        btn.disabled = true;

        const supaId = document.getElementById("crudSupaId").value;
        const legacyId = document.getElementById("crudLegacyId").value;
        btn.textContent = supaId ? "Guardando en Supabase..." : "Enviando a API y guardando...";

        const payload = {
            nombre: document.getElementById("crudNombre").value.trim(),
            especialidad: document.getElementById("crudEspecialidad").value.trim(),
            tipo: document.getElementById("crudTipo").value,
            precio: parseFloat(document.getElementById("crudPrecio").value),
            precio_oferta: parseFloat(document.getElementById("crudOferta").value) || 0,
            imagen_url: document.getElementById("crudImagen").value.trim() || FOTOS_RAPIDAS.Consulta,
            descripcion: document.getElementById("crudDescripcion").value.trim()
        };

        try {
            if (supaId) {
                await actualizarServicioSupabase(Number(supaId), payload);
            } else if (legacyId) {
                await crearServicioSupabase(payload);
                const ocultos = JSON.parse(localStorage.getItem("vitalis_ocultos") || "[]");
                ocultos.push(Number(legacyId));
                localStorage.setItem("vitalis_ocultos", JSON.stringify(ocultos));
            } else {
                await crearServicioPorApi(payload);
            }
            document.getElementById("modalCrudGlobal").style.display = "none";
            location.reload();
        } catch (err) {
            alert("Error al guardar: " + err.message);
        } finally {
            btn.disabled = false;
            btn.textContent = "Guardar Cambios";
        }
    });
}

function abrirModalCrud(datos = null) {
    const modal = document.getElementById("modalCrudGlobal");
    const titulo = document.getElementById("crudModalTitulo");

    if (datos) {
        titulo.textContent = "✏️ Editar Servicio";
        document.getElementById("crudSupaId").value = datos.supaId || "";
        document.getElementById("crudLegacyId").value = datos.legacyId || "";
        document.getElementById("crudNombre").value = datos.nombre || "";
        document.getElementById("crudEspecialidad").value = datos.especialidad || "Servicio Clínico";
        document.getElementById("crudTipo").value = datos.tipo || "consulta";
        document.getElementById("crudPrecio").value = datos.precio || 0;
        document.getElementById("crudOferta").value = datos.precioOferta || 0;
        document.getElementById("crudImagen").value = datos.imagen || "";
        document.getElementById("crudDescripcion").value = datos.descripcion || "";
    } else {
        titulo.textContent = "➕ Nuevo Servicio / Evento";
        document.getElementById("formCrudGlobal").reset();
        document.getElementById("crudSupaId").value = "";
        document.getElementById("crudLegacyId").value = "";
    }
    modal.style.display = "flex";
}

function crearTarjetaHTML(s) {
    const tieneOferta = Number(s.precio_oferta) > 0 && Number(s.precio_oferta) < Number(s.precio);
    const precioMostrar = tieneOferta ? Number(s.precio_oferta).toFixed(2) : Number(s.precio).toFixed(2);

    return `
        <div class="card-producto" data-supa-id="${s.id}" data-enhanced="true">
            ${tieneOferta ? `<span class="badge-oferta-tag">OFERTA</span>` : ""}
            <img src="${s.imagen_url || FOTOS_RAPIDAS.Consulta}" alt="${s.nombre}">
            <span class="badge-especialidad">${s.especialidad}</span>
            <h3>${s.nombre}</h3>
            <p>${s.descripcion || ""}</p>
            <div class="precio">
                ${tieneOferta ? `<span class="tachado">S/ ${Number(s.precio).toFixed(2)}</span>` : ""}
                <strong>S/ ${precioMostrar}</strong>
            </div>
            <a href="carrito.html">Agendar cita</a>
            <button type="button" class="btn-agregar" data-id="${10000 + s.id}">Agregar al carrito</button>
            <div class="acciones-admin-card">
                <button type="button" class="btn-admin-edit" data-supa-id="${s.id}">✏️ Editar</button>
                <button type="button" class="btn-admin-del" data-supa-id="${s.id}">🗑️ Eliminar</button>
            </div>
        </div>
    `;
}

async function inyectarServiciosYBotones() {
    const grids = document.querySelectorAll("#listaProductos, #serviciosDestacados, .grid-3, .grid-4");
    if (!grids.length) return;

    const ocultos = JSON.parse(localStorage.getItem("vitalis_ocultos") || "[]");

    // 1. Cargar servicios guardados en Supabase e insertarlos en la grilla principal
    try {
        cacheServiciosSupa = await listarServiciosSupabase();
        const gridPrincipal = document.getElementById("listaProductos") || grids[grids.length - 1];

        if (gridPrincipal && cacheServiciosSupa.length > 0) {
            cacheServiciosSupa.forEach(s => {
                if (!gridPrincipal.querySelector(`[data-supa-id="${s.id}"]`)) {
                    gridPrincipal.insertAdjacentHTML("afterbegin", crearTarjetaHTML(s));
                }
            });
        }
    } catch (e) {
        console.warn("Supabase aún sin datos o cargando:", e.message);
    }

    // 2. Decorar las tarjetas existentes (de Render) con Editar y Eliminar
    document.querySelectorAll(".card-producto:not([data-enhanced])").forEach(card => {
        card.dataset.enhanced = "true";
        if (card.querySelector(".btn-editar-srv, .btn-eliminar-srv")) return;

        const supaId = card.dataset.supaId;
        if (supaId) {
            card.insertAdjacentHTML("beforeend", `
                <div class="acciones-admin-card">
                    <button type="button" class="btn-admin-edit" data-supa-id="${supaId}">✏️ Editar</button>
                    <button type="button" class="btn-admin-del" data-supa-id="${supaId}">🗑️ Eliminar</button>
                </div>
            `);
            return;
        }

        const btnAdd = card.querySelector(".btn-agregar");
        const linkDetalle = card.querySelector("a");
        const idMatch = btnAdd?.dataset.id || linkDetalle?.href?.match(/id=(\d+)/)?.[1];
        const legacyId = Number(idMatch) || 0;

        if (legacyId && ocultos.includes(legacyId)) {
            card.remove();
            return;
        }

        // Solo añadir botones CRUD si la tarjeta tiene precio (es un servicio, no una especialidad)
        if (card.querySelector(".precio")) {
            card.insertAdjacentHTML("beforeend", `
                <div class="acciones-admin-card">
                    <button type="button" class="btn-admin-edit" data-legacy-id="${legacyId}">✏️ Editar</button>
                    <button type="button" class="btn-admin-del" data-legacy-id="${legacyId}">🗑️ Eliminar</button>
                </div>
            `);
        }
    });
}

// Delegación global para Editar y Eliminar en cualquier tarjeta
document.addEventListener("click", async (e) => {
    const btnEdit = e.target.closest(".btn-admin-edit");
    if (btnEdit) {
        const card = btnEdit.closest(".card-producto");
        const supaId = btnEdit.dataset.supaId;

        if (supaId) {
            const srv = cacheServiciosSupa.find(x => x.id === Number(supaId));
            if (srv) {
                abrirModalCrud({
                    supaId: srv.id,
                    nombre: srv.nombre,
                    especialidad: srv.especialidad,
                    tipo: srv.tipo,
                    precio: srv.precio,
                    precioOferta: srv.precio_oferta,
                    imagen: srv.imagen_url,
                    descripcion: srv.descripcion
                });
            }
        } else {
            const precioNormal = parseFloat((card.querySelector(".tachado")?.textContent || card.querySelector(".precio strong")?.textContent || "0").replace(/[^\d.]/g, ""));
            const precioActual = parseFloat((card.querySelector(".precio strong")?.textContent || "0").replace(/[^\d.]/g, ""));
            abrirModalCrud({
                legacyId: btnEdit.dataset.legacyId,
                nombre: card.querySelector("h3")?.textContent?.trim(),
                especialidad: "Servicio Clínico",
                precio: precioNormal,
                precioOferta: precioActual < precioNormal ? precioActual : 0,
                imagen: card.querySelector("img")?.src,
                descripcion: card.querySelector("p")?.textContent?.trim()
            });
        }
    }

    const btnDel = e.target.closest(".btn-admin-del");
    if (btnDel) {
        const card = btnDel.closest(".card-producto");
        const nombre = card?.querySelector("h3")?.textContent?.trim() || "este servicio";
        if (!confirm(`¿Seguro que deseas eliminar "${nombre}"?`)) return;

        const supaId = btnDel.dataset.supaId;
        const legacyId = Number(btnDel.dataset.legacyId);

        if (supaId) {
            await eliminarServicioSupabase(Number(supaId));
        } else if (legacyId) {
            const ocultos = JSON.parse(localStorage.getItem("vitalis_ocultos") || "[]");
            ocultos.push(legacyId);
            localStorage.setItem("vitalis_ocultos", JSON.stringify(ocultos));
        }
        card.remove();
    }
});

window.addEventListener("DOMContentLoaded", () => {
    inyectarEstilosYModal();
    setTimeout(inyectarServiciosYBotones, 600);
    setTimeout(inyectarServiciosYBotones, 1800);
});