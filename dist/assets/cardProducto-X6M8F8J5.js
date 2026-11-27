import{n as e}from"./formato-B7tJeOHC.js";function t(t){let n=t.precioOferta>0?`<span class="tachado">${e(t.precio)}</span>
           <strong>${e(t.precioOferta)}</strong>`:`<strong>${e(t.precio)}</strong>`;return`
        <article class="card-producto" ${t.supabaseId?`data-supa-id="${t.supabaseId}"`:``}>
            <img src="${t.imagenUrl}" alt="${t.nombre}" loading="lazy">
            <h3>${t.nombre}</h3>
            <p>${t.descripcion}</p>
            <p class="precio">${n}</p>
            <a href="detalle.html?id=${t.id}">Ver detalle</a>
            <button data-id="${t.id}" class="btn-agregar">Agregar al carrito</button>
        </article>
    `}export{t};