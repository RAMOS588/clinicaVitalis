import{n as e,t}from"./alerta-CCTWZA5W.js";import{t as n}from"./promocionService-DVaNfo0n.js";import{t as r}from"./loader-_jWKwFpc.js";import{n as i,t as a}from"./formato-B7tJeOHC.js";var o=document.getElementById(`listaPromociones`);async function s(){r(o);try{let t=await n(!0);if(!t.length){e(o,`No hay promociones vigentes.`);return}o.innerHTML=t.map(e=>`
            <div class="card-producto">
                <h3>${e.titulo}</h3>
                <p>${e.descripcion}</p>
                <p class="precio"><strong>${i(e.precioOferta)}</strong></p>
                <p><small>Desde: ${a(e.fechaInicio)}</small></p>
                <p><small>Hasta: ${a(e.fechaFin)}</small></p>
            </div>
        `).join(``)}catch(e){t(o,e.message)}}s();