import { agregarItem, obtenerCarrito } from "./storage.js";

function mostrarToast(texto) {
    const anterior = document.querySelector(".toast-vitalis");
    if (anterior) anterior.remove();

    const toast = document.createElement("div");
    toast.className = "toast-vitalis";
    toast.innerHTML = `
        <span>✅ ${texto}</span>
        <a href="carrito.html" style="color:#fde68a; text-decoration:underline; font-weight:700;">Ver carrito</a>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

export function actualizarContadorNavbar() {
    const linkCarrito = document.querySelector('header#navbar a[href*="carrito"]');
    if (!linkCarrito) return;
    const carrito = obtenerCarrito();
    const totalItems = carrito.reduce((acc, item) => acc + (item.cantidad || 1), 0);
    linkCarrito.textContent = totalItems > 0 ? `Carrito (${totalItems})` : "Carrito";
}

// Delegación global: funciona en index.html, catalogo.html, detalle.html y promociones.html
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-agregar");
    if (!btn) return;

    e.preventDefault();
    const card = btn.closest(".card-producto") || btn.closest(".detalle-producto");
    const id = Number(btn.dataset.id) || Date.now();

    const nombre = card?.querySelector("h3, h1")?.textContent?.trim() || "Servicio Médico";
    const imagen = card?.querySelector("img")?.src || "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800";
    const precioTexto = card?.querySelector(".precio strong")?.textContent || "0";
    const precio = parseFloat(precioTexto.replace(/[^\d.]/g, "")) || 0;

    agregarItem({
        id,
        nombre,
        imagen,
        precio,
        precioOferta: 0,
        cantidad: 1
    });

    actualizarContadorNavbar();
    mostrarToast(`"${nombre}" agregado al carrito`);
});

window.addEventListener("DOMContentLoaded", () => {
    setTimeout(actualizarContadorNavbar, 150);
});