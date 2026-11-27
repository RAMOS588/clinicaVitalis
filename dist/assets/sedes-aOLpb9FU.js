import{n as e,t}from"./alerta-CCTWZA5W.js";import{t as n}from"./sedeService-DsriAOiD.js";import{t as r}from"./loader-_jWKwFpc.js";var i=document.getElementById(`listaSedes`);async function a(){r(i);try{let t=await n();if(!t.length){e(i,`No hay sedes registradas.`);return}i.innerHTML=t.map(e=>`
            <div class="card-producto">
                <h3>${e.nombre}</h3>
                <p><strong>Dirección:</strong> ${e.direccion}</p>
                <p><strong>Distrito:</strong> ${e.distrito}</p>
                <p><strong>Teléfono:</strong> ${e.telefono}</p>
                <p><strong>Horario:</strong> ${e.horarioAtencion}</p>
            </div>
        `).join(``)}catch(e){t(i,e.message)}}a();