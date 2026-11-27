import{i as e,n as t,t as n}from"./alerta-CCTWZA5W.js";import{t as r}from"./especialidadService-48gBY2E-.js";import{t as i}from"./promocionService-DVaNfo0n.js";import{t as a}from"./cardProducto-X6M8F8J5.js";import{t as o}from"./loader-_jWKwFpc.js";import{n as s,t as c}from"./formato-B7tJeOHC.js";var l=document.getElementById(`especialidadesDestacadas`),u=document.getElementById(`promocionesVigentes`),d=document.getElementById(`productosDestacados`);async function f(){o(l);try{let e=await r();if(!e.length){t(l);return}l.innerHTML=e.map(e=>`
            <div class="card-producto">
                <img src="${e.iconoUrl}" alt="${e.nombre}">
                <h3>${e.nombre}</h3>
                <p>${e.descripcion}</p>
            </div>
        `).join(``)}catch(e){n(l,e.message)}}async function p(){o(u);try{let e=await i(!0);if(!e.length){t(u,`No hay promociones vigentes.`);return}u.innerHTML=e.map(e=>`
            <div class="card-producto">
                <h3>${e.titulo}</h3>
                <p>${e.descripcion}</p>
                <p class="precio"><strong>${s(e.precioOferta)}</strong></p>
                <p><small>Válido hasta: ${c(e.fechaFin)}</small></p>
            </div>
        `).join(``)}catch(e){n(u,e.message)}}async function m(){o(d);try{let n=await e();if(!n.length){t(d);return}d.innerHTML=n.slice(0,4).map(a).join(``)}catch(e){n(d,e.message)}}f(),p(),m();