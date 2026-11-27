import { apiFetch } from "../api/apiClient.js";

export function listarProductos(filtros = {}) {
    const params = new URLSearchParams();

    if (filtros.q)              params.append("q", filtros.q);
    if (filtros.especialidadId) params.append("especialidadId", filtros.especialidadId);
    if (filtros.tipo)           params.append("tipo", filtros.tipo);

    const query = params.toString();
    return apiFetch(`/api/productos${query ? "?" + query : ""}`);
}

export function obtenerProducto(id) {
    return apiFetch(`/api/productos/${id}`);
}

export function crearProducto(datos) {
    return apiFetch("/api/productos", {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

export function crearServicioPorApi(servicio) {
    return crearProducto({
        codigo: `WEB-${crypto.randomUUID()}`,
        nombre: servicio.nombre,
        descripcion: servicio.descripcion,
        precio: servicio.precio,
        precioOferta: servicio.precio_oferta,
        duracionMinutos: 30,
        tipo: servicio.tipo,
        especialidadId: 0,
        especialidad: servicio.especialidad,
        imagenUrl: servicio.imagen_url
    }).then(producto => {
        if (!Number.isInteger(Number(producto?.supabaseId)) || Number(producto.supabaseId) <= 0) {
            throw new Error("La API de Render aún no tiene activa la integración con Supabase. No se confirmó el guardado.");
        }
        return producto;
    });
}
