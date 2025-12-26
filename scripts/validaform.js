/*Datos de contacto*/
let subBoton = document.getElementById("enviar");
let miForm = document.getElementById("formulario");


subBoton.addEventListener("click",(evento)=>{
    evento.preventDefault();

    valido = validar();

    if(valido == true){
        miForm.submit();
    }

})

function validar() {
    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let telefono = document.getElementById("tlf").value;
    let correo = document.getElementById("correo").value;
    let privacidad = document.getElementById("privacidad");
    let tratamientos = document.getElementById("select").value;

    /*Validar Nombre*/
    if(nombre == null || nombre == ""){
        alert("El campo nombre esta en blanco");
        return false;
    }
    let name_re = /^[a-zA-Z ]{2,15}$/;
    if(!name_re.exec(nombre)){
        alert("El nombre solo puede contener letras  entre 2 y 15 caracteres");
        return false
    }

    /*Validar Apellidos*/
    if(apellidos == null || apellidos ==""){
        alert("El campo apellidos esta en blanco");
        return false;
    }
    let apellidos_re = /^[a-zA-Z ]{2,40}$/;
    if(!apellidos_re.exec(apellidos)){
        alert("Apellidos solo puede contener letras entre 2 y 40 ceracteres");
        return false;
    }

     /*Validar Telefono*/
    if (telefono == null || telefono == ""){
        alert("El campo telefono esta en blanco");
        return false;
     }
    let telefono_re = /^\d{9}/;
    if(!telefono_re.exec(telefono)){
        alert("El campo debe tener 9 numeros");
         return false;
    }
    /*Validar Correo*/
    if (correo == null || correo == ""){
        alert("El campo correo no puede estar vacio");
        return false;
    }
    let correo_re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!correo_re.exec(correo)){
        alert("Ingrese un correo electronico valido")
         return false;
    }
      /*Validar Checkbox*/
    if(!privacidad.checked){
        alert("Tienes que aceptar las condiciones de privacidad");
        return false;
    }
    /*Validar tratamientos Populares*/
    if (tratamientos == null || tratamientos == ""){
        alert ("Debes elegir almenos un tratamiento para que podamos darte un presupuesto");
        return false;
    }
    return true;
};


  /*/*Presupuesto*/
  //Elementos del DOM
    document.addEventListener("DOMContentLoaded", function(){
        const miSelect = document.getElementById("select");
        const miInput = document.getElementById("total");
        const relaxCheckbox = document.getElementById("relax");
        const balanceCheckbox = document.getElementById("balance");
        const deepCheckbox = document.getElementById("deep");
        const inputFecha = document.getElementById("fecha")

        if(!miSelect || !miInput || !relaxCheckbox || !balanceCheckbox || !deepCheckbox){
            alert("Error: Uno o mas elementos no se encuentran en el DOM");
            return;
        }

        function actualizarPresupuesto(){
            let total = 0;

           // 1. Sumar tratamiento principal 
            if (miSelect.value){
                total += parseFloat(miSelect.value) || 0;
            }

             // 2. Sumar tratamientos adicionales
            if(relaxCheckbox.checked) total += 75;
            if(balanceCheckbox.checked) total += 99;
            if(deepCheckbox.checked) total += 119; 
           

            // 3. Aplicar descuento por antelación
            const mesAntelacion = parseFloat(inputFecha.value)||0
            if (mesAntelacion > 0){
                const descuento = mesAntelacion *10;
                total = Math.max(total - descuento, 0);// No permitir negativo
            }

             // 4. Actualizar input total
                miInput.value = total;
                

            
            
        }
            // Eventos que disparan el recálculo
        miSelect.addEventListener("change", actualizarPresupuesto); 
        relaxCheckbox.addEventListener("change",actualizarPresupuesto);
        balanceCheckbox.addEventListener("change",actualizarPresupuesto);
        deepCheckbox.addEventListener("change",actualizarPresupuesto);
        inputFecha.addEventListener("input", actualizarPresupuesto); 
        
    });









   



