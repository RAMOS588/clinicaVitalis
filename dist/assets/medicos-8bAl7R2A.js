import{n as e,t}from"./alerta-CCTWZA5W.js";import{t as n}from"./medicoService-KIDimcBe.js";import{t as r}from"./especialidadService-48gBY2E-.js";import{t as i}from"./loader-_jWKwFpc.js";var a=document.getElementById(`listaMedicos`),o=document.getElementById(`filtroEspecialidadMedicos`);async function s(){try{(await r()).forEach(e=>{o.innerHTML+=`<option value="${e.id}">${e.nombre}</option>`})}catch(e){t(o,e.message)}}async function c(r=``){i(a);try{let t=await n(r||void 0);if(!t.length){e(a,`No hay médicos registrados para esa especialidad.`);return}a.innerHTML=t.map(e=>`
            <div class="card-producto">
                <img src="${e.fotoUrl}" alt="${e.nombres}">
                <h3>${e.nombres} ${e.apellidos}</h3>
                <p><strong>Colegiatura:</strong> ${e.colegiatura}</p>
                <p><strong>Experiencia:</strong> ${e.experienciaAnios} años</p>
            </div>
        `).join(``)}catch(e){t(a,e.message)}}o.addEventListener(`change`,()=>c(o.value)),s(),c();