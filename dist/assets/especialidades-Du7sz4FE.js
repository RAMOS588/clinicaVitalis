import{n as e,t}from"./alerta-CCTWZA5W.js";import{t as n}from"./especialidadService-48gBY2E-.js";import{t as r}from"./loader-_jWKwFpc.js";var i=document.getElementById(`listaEspecialidades`);async function a(){r(i);try{let t=await n();if(!t.length){e(i,`No hay especialidades registradas.`);return}i.innerHTML=t.map(e=>`
            <div class="card-producto">
                <img src="${e.iconoUrl}" alt="${e.nombre}">
                <h3>${e.nombre}</h3>
                <p>${e.descripcion}</p>
                <a href="catalogo.html?especialidadId=${e.id}">Ver servicios</a>
            </div>
        `).join(``)}catch(e){t(i,e.message)}}a();