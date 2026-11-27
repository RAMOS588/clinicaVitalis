import "../components/navbar.js";
import { crearServicioPorApi, listarProductos } from "../services/productoService.js";
import { listarEspecialidades } from "../services/especialidadService.js";
import { listarSedes } from "../services/sedeService.js";
import {
    listarServiciosSupabase,
    crearServicioSupabase,
    actualizarServicioSupabase,
    eliminarServicioSupabase
} from "../services/supabaseService.js";
import { crearCardProducto } from "../components/cardProducto.js";
import { mostrarLoader } from "../components/loader.js";
import { mostrarError, mostrarVacio } from "../components/alerta.js";

const contenedor = document.getElementById("listaProductos");
const filtroEspecialidad = document.getElementById("filtroEspecialidad");
const filtroSede = document.getElementById("filtroSede");
const filtroTipo = document.getElementById("filtroTipo");
const inputBusqueda = document.getElementById("busqueda");
const seccionFiltros = document.querySelector(".filtros");

let productosCargados = [];

function obtenerEspecialidadId(nombre) {
    const especialidad = nombre?.trim().toLowerCase();
    return {
        "traumatología": 1,
        "traumatologia": 1,
        "pediatría": 2,
        "pediatria": 2,
        "medicina general": 3,
        "laboratorio clínico": 4,
        "laboratorio clinico": 4
    }[especialidad] || 0;
}

function inicializarUIAdmin() {
    if (seccionFiltros && !document.getElementById("btnNuevoServicio")) {
        const btnNuevo = document.createElement("button");
        btnNuevo.id = "btnNuevoServicio";
        btnNuevo.type = "button";
        btnNuevo.className = "btn-primario";
        btnNuevo.style.marginTop = "0";
        btnNuevo.innerHTML = "+ Nuevo Servicio";
        btnNuevo.onclick = () => abrirModalServicio();
        seccionFiltros.appendChild(btnNuevo);
    }

    if (!document.getElementById("modalServicio")) {
        document.body.insertAdjacentHTML("beforeend", `
            <div id="modalServicio" style="display:none; position:fixed; inset:0; background:rgba(15,23,42,0.65); backdrop-filter:blur(3px); z-index:9999; align-items:center; justify-content:center; padding:1rem;">
                <div style="background:white; padding:1.75rem; border-radius:16px; width:100%; max-width:480px; box-shadow:0 20px 35px rgba(0,0,0,0.25);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <h2 id="tituloModalServicio" style="margin:0; border:none; padding:0;">Nuevo Servicio Médico</h2>
                        <button type="button" id="cerrarModalServicio" style="background:none; border:none; font-size:1.6rem; cursor:pointer; color:#64748b;">&times;</button>
                    </div>
                    <form id="formServicioCRUD" class="form-cita" style="margin-top:0; max-width:100%; border:none; box-shadow:none; padding:0;">
                        <input type="hidden" id="srvId">
                        <input type="hidden" id="srvLegacyId">
                        <input type="text" id="srvNombre" placeholder="Nombre del servicio (Ej. Consulta Dermatológica)" required>
                        <input type="text" id="srvEspecialidad" placeholder="Especialidad (Ej. Dermatología)" required>
                        <select id="srvTipo">
                            <option value="consulta">Consulta</option>
                            <option value="paquete">Paquete</option>
                            <option value="procedimiento">Procedimiento</option>
                        </select>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem;">
                            <input type="number" step="0.01" id="srvPrecio" placeholder="Precio normal (S/)" required>
                            <input type="number" step="0.01" id="srvOferta" placeholder="Precio oferta (0 si no hay)" value="0">
                        </div>
                        <input type="url" id="srvImagen" placeholder="URL de imagen (opcional)">
                        <input type="text" id="srvDescripcion" placeholder="Descripción breve del servicio" required>
                        <button type="submit" class="btn-primario" id="btnGuardarServicio" style="width:100%;">Guardar Servicio</button>
                    </form>
                </div>
            </div>
        `);

        document.getElementById("cerrarModalServicio").onclick = () => {
            document.getElementById("modalServicio").style.display = "none";
        };
        document.getElementById("formServicioCRUD").addEventListener("submit", guardarServicio);
    }
}

function abrirModalServicio(servicio = null) {
    const modal = document.getElementById("modalServicio");
    const titulo = document.getElementById("tituloModalServicio");

    if (servicio) {
        titulo.textContent = "Editar Servicio";
        document.getElementById("srvId").value = servicio.supabaseId || "";
        document.getElementById("srvLegacyId").value = servicio.esSupabase ? "" : servicio.id;
        document.getElementById("srvNombre").value = servicio.nombre;
        document.getElementById("srvEspecialidad").value = servicio.especialidad || "General";
        document.getElementById("srvTipo").value = servicio.tipo || "consulta";
        document.getElementById("srvPrecio").value = servicio.precio;
        document.getElementById("srvOferta").value = servicio.precioOferta || 0;
        document.getElementById("srvImagen").value = servicio.imagen || "";
        document.getElementById("srvDescripcion").value = servicio.descripcion || "";
    } else {
        titulo.textContent = "Nuevo Servicio Médico";
        document.getElementById("formServicioCRUD").reset();
        document.getElementById("srvId").value = "";
        document.getElementById("srvLegacyId").value = "";
    }
    modal.style.display = "flex";
}

async function guardarServicio(e) {
    e.preventDefault();
    const btn = document.getElementById("btnGuardarServicio");
    btn.disabled = true;
    btn.textContent = "Guardando en API y Supabase...";

    const supaId = document.getElementById("srvId").value;
    const legacyId = document.getElementById("srvLegacyId").value;

    const payload = {
        nombre: document.getElementById("srvNombre").value.trim(),
        especialidad: document.getElementById("srvEspecialidad").value.trim(),
        tipo: document.getElementById("srvTipo").value,
        precio: parseFloat(document.getElementById("srvPrecio").value),
        precio_oferta: parseFloat(document.getElementById("srvOferta").value) || 0,
        imagen_url: document.getElementById("srvImagen").value.trim() || "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
        descripcion: document.getElementById("srvDescripcion").value.trim()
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
        document.getElementById("modalServicio").style.display = "none";
        await cargarProductos();
    } catch (error) {
        alert("Error al guardar: " + error.message);
    } finally {
        btn.disabled = false;
        btn.textContent = "Guardar Servicio";
    }
}

async function cargarFiltros() {
    try {
        const [especialidades, sedes] = await Promise.all([
            listarEspecialidades(),
            listarSedes()
        ]);
        especialidades.forEach(e => {
            filtroEspecialidad.innerHTML += `<option value="${e.id}">${e.nombre}</option>`;
        });
        sedes.forEach(s => {
            filtroSede.innerHTML += `<option value="${s.id}">${s.nombre}</option>`;
        });
    } catch (error) {
        mostrarError(filtroEspecialidad, error.message);
    }
}

async function cargarProductos(filtros = {}) {
    mostrarLoader(contenedor);

    try {
        const [apiProductos, supaRaw] = await Promise.all([
            listarProductos(filtros).catch(() => []),
            listarServiciosSupabase().catch(() => [])
        ]);

        const ocultos = JSON.parse(localStorage.getItem("vitalis_ocultos") || "[]");
        const apiSupabaseIds = new Set(
            (apiProductos || [])
                .map(p => Number(p.supabaseId))
                .filter(Boolean)
        );
        const apiFiltrados = (apiProductos || [])
            .filter(p => !ocultos.includes(p.id))
            .map(p => ({
                ...p,
                esSupabase: Boolean(p.supabaseId),
                imagen: p.imagenUrl
            }));

        let supaProductos = supaRaw
            .filter(s => !apiSupabaseIds.has(Number(s.id)))
            .map(s => ({
            id: 10000 + s.id,
            supabaseId: s.id,
            esSupabase: true,
            nombre: s.nombre,
            especialidad: s.especialidad,
            especialidadId: obtenerEspecialidadId(s.especialidad),
            tipo: s.tipo,
            precio: Number(s.precio),
            precioOferta: Number(s.precio_oferta || 0),
            imagen: s.imagen_url || "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
            descripcion: s.descripcion
            }));

        if (filtros.q) {
            const q = filtros.q.toLowerCase();
            supaProductos = supaProductos.filter(p =>
                p.nombre.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q)
            );
        }
        if (filtros.tipo) {
            supaProductos = supaProductos.filter(p => p.tipo === filtros.tipo);
        }
        if (filtros.especialidadId) {
            supaProductos = supaProductos.filter(p => p.especialidadId === Number(filtros.especialidadId));
        }

        const productos = [...supaProductos, ...apiFiltrados];

        if (productos.length === 0) {
            mostrarVacio(contenedor, "No hay servicios que coincidan con tu búsqueda.");
            return;
        }

        productosCargados = productos;

        contenedor.innerHTML = productos.map(p => {
            let cardHTML = crearCardProducto(p);
            const badge = `<span style="display:inline-block; align-self:flex-start; background:#f0fdfa; color:#0f766e; font-size:0.75rem; font-weight:700; padding:0.2rem 0.6rem; border-radius:99px; margin-bottom:0.5rem;">${p.especialidad || "Servicio Clínico"}</span>`;
            cardHTML = cardHTML.replace("<h3>", `${badge}<h3>`);

            const botonesCRUD = `
                <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
                    <button type="button" class="btn-editar-srv" data-id="${p.id}" style="flex:1; background:#0284c7; color:white;">✏️ Editar</button>
                    <button type="button" class="btn-eliminar-srv" data-id="${p.id}" style="flex:1; background:#dc2626; color:white;">🗑️ Eliminar</button>
                </div>
            `;
            return cardHTML.replace(/<\/div>\s*$/, `${botonesCRUD}</div>`);
        }).join("");

        document.querySelectorAll(".btn-editar-srv").forEach(btn => {
            btn.addEventListener("click", () => {
                const srv = productosCargados.find(x => x.id === Number(btn.dataset.id));
                if (srv) abrirModalServicio(srv);
            });
        });

        document.querySelectorAll(".btn-eliminar-srv").forEach(btn => {
            btn.addEventListener("click", async () => {
                const srv = productosCargados.find(x => x.id === Number(btn.dataset.id));
                if (!srv || !confirm(`¿Eliminar "${srv.nombre}" del catálogo?`)) return;

                if (srv.esSupabase) {
                    await eliminarServicioSupabase(srv.supabaseId);
                } else {
                    const ocultosActuales = JSON.parse(localStorage.getItem("vitalis_ocultos") || "[]");
                    ocultosActuales.push(srv.id);
                    localStorage.setItem("vitalis_ocultos", JSON.stringify(ocultosActuales));
                }
                await cargarProductos();
            });
        });
    } catch (error) {
        mostrarError(contenedor, error.message);
    }
}

let temporizador;
inputBusqueda.addEventListener("input", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
        cargarProductos({
            q: inputBusqueda.value.trim(),
            especialidadId: filtroEspecialidad.value,
            tipo: filtroTipo.value
        });
    }, 400);
});

[filtroEspecialidad, filtroTipo, filtroSede].forEach(select => {
    select.addEventListener("change", () => {
        cargarProductos({
            q: inputBusqueda.value.trim(),
            especialidadId: filtroEspecialidad.value,
            tipo: filtroTipo.value
        });
    });
});

inicializarUIAdmin();
cargarFiltros();
cargarProductos();