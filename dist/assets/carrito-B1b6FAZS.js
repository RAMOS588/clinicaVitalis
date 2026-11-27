import{d as e,f as t,i as n,o as r,p as i,t as a}from"./alerta-CCTWZA5W.js";import{t as o}from"./medicoService-KIDimcBe.js";import{t as s}from"./sedeService-DsriAOiD.js";import{n as c}from"./formato-B7tJeOHC.js";function l(e){return r(`/api/citas`,{method:`POST`,body:JSON.stringify(e)})}var u=document.getElementById(`listaCarrito`),d=document.getElementById(`formCita`),f=document.getElementById(`mensajeCita`),p=document.getElementById(`selectProducto`),m=document.getElementById(`selectMedico`),h=document.getElementById(`selectSede`);function g(){let t=i();t.length?(u.innerHTML=t.map(e=>`
        <div class="item-carrito">
            <div>
                <strong>${e.nombre}</strong>
                <p>${c(e.precioOferta>0?e.precioOferta:e.precio)}</p>
            </div>
            <button data-id="${e.id}" class="btn-eliminar">Eliminar</button>
        </div>
    `).join(``),document.querySelectorAll(`.btn-eliminar`).forEach(t=>{t.addEventListener(`click`,()=>{e(Number(t.dataset.id)),g()})})):u.innerHTML=`<p class="alerta alerta-vacio">Tu carrito está vacío.</p>`}async function _(){try{let[e,t,r]=await Promise.all([n(),o(),s()]);e.forEach(e=>{p.innerHTML+=`<option value="${e.id}">${e.nombre}</option>`}),t.forEach(e=>{m.innerHTML+=`<option value="${e.id}">${e.nombres} ${e.apellidos}</option>`}),r.forEach(e=>{h.innerHTML+=`<option value="${e.id}">${e.nombre}</option>`})}catch(e){a(f,e.message)}}d.addEventListener(`submit`,async e=>{e.preventDefault(),f.innerHTML=`<p class="info">Enviando solicitud...</p>`;let n={pacienteNombre:d.nombre.value.trim(),pacienteDocumento:d.documento.value.trim(),pacienteTelefono:d.telefono.value.trim(),productoId:Number(d.productoId.value),medicoId:Number(d.medicoId.value),sedeId:Number(d.sedeId.value),fecha:d.fecha.value,hora:d.hora.value};try{let e=await l(n);f.innerHTML=`
            <div class="alerta alerta-exito">
                <strong>Cita registrada correctamente.</strong>
                <p>Estado: ${e.estado}</p>
                <p>Fecha: ${e.fecha} a las ${e.hora}</p>
            </div>
        `,t(),g()}catch(e){f.innerHTML=`
            <div class="alerta alerta-error">
                <strong>No se pudo registrar la cita.</strong>
                <p>${e.message}</p>
            </div>
        `}}),g(),_();