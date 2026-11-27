import{a as e,t}from"./alerta-CCTWZA5W.js";import{t as n}from"./medicoService-KIDimcBe.js";import{t as r}from"./sedeService-DsriAOiD.js";import{t as i}from"./loader-_jWKwFpc.js";import{n as a}from"./formato-B7tJeOHC.js";var o=document.getElementById(`detalleProducto`),s=new URLSearchParams(location.search).get(`id`);async function c(){if(!s)t(o,`No se especificó un servicio.`);else{i(o,`Cargando detalle del servicio...`);try{let[t,i,c]=await Promise.all([e(s),n(),r()]),l=i.filter(e=>t.medicoIds?.includes(e.id)),u=c.filter(e=>t.sedeIds?.includes(e.id)),d=t.precioOferta>0?`<span class="tachado">${a(t.precio)}</span>
               <strong>${a(t.precioOferta)}</strong>`:`<strong>${a(t.precio)}</strong>`;o.innerHTML=`
            <h1>${t.nombre}</h1>
            <img src="${t.imagenUrl}" alt="${t.nombre}">
            <p>${t.descripcion}</p>
            <p class="precio">${d}</p>
            <p><strong>Duración:</strong> ${t.duracionMinutos} minutos</p>
            <p><strong>Incluye:</strong> ${t.incluye}</p>
            <p><strong>Preparación previa:</strong> ${t.preparacionPrevia}</p>

            <h2>Médicos que lo brindan</h2>
            ${l.length?`<ul>${l.map(e=>`<li>${e.nombres} ${e.apellidos} — ${e.colegiatura}</li>`).join(``)}</ul>`:`<p>No hay médicos asignados actualmente.</p>`}

            <h2>Sedes disponibles</h2>
            ${u.length?`<ul>${u.map(e=>`<li>${e.nombre} — ${e.distrito}</li>`).join(``)}</ul>`:`<p>No hay sedes asignadas actualmente.</p>`}
        `}catch(e){t(o,e.message)}}}c();