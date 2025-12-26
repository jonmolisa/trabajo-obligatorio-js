/*form contacto*/

let subBoton = document.getElementById("enviar");
let miForm = document.getElementById("contacto");

subBoton.addEventListener("click",(evento)=>{
    evento.preventDefault();

    valido = validar();
    if(valido == true){
        miForm.submit();

    }
})

function validar (){
    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let telefono = document.getElementById("tlf").value.trim();
    let correo = document.getElementById("correo").value;
    let privacidad = document.getElementById("privacidad");

    /*Validar Nombre*/
    if (nombre == null || nombre == ""){
        alert("El campo nombre esta en blanco");
        return false;
    }
    let name_re = /^[a-zA-Z]{2,15}$/;
    if(!name_re.exec(nombre)){
        alert ("El nombre solo puede contyener letras entre 2 y 15 caracteres");
        return false;
    }

    /*Validar Apellidos*/
    if (apellidos == null || apellidos == ""){
        alert("El campo apellidos no puede estar en blanco");
        return false;
    }
    let apellidos_re = /^[a-zA-Z ]{2,40}$/;
    if (!apellidos_re.exec(apellidos)){
        alert ("Apellidos solo puede contener letras entre 2 y 40 caracteres");
        return false;
    }
    /*Validar telefono*/
    if (telefono == null || telefono == ""){
        alert("El campo telefono esta en blanco");
        return false;
    }
    let telefono_re = /^\d{9}$/;
    if (!telefono_re.exec(telefono)){
        alert ("El campo telefono solo puede tener 9 digitos");
        return false;
    }
    /*Validar Correo*/
    if (correo == null || correo == ""){
        alert ("El campo correo no puede estar vacio");
        return false;
    }
    let correo_re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correo_re.exec(correo)){
        alert ("El campo correo no es valido");
        return false;
    }
    /*Validar Checkbox Privacidad*/
    if (!privacidad.checked){
        alert("Tienes que aceptar las condiciones de privacidad");
        return false;
    }
   return true;
}

/*Mapa*/
let options = {
    enableHighAccuracy:true,
    timeout: 5000,
    maximunAge:0,

}
if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(
        success,
        error,
        options
    );

}else{
    alert("Los servicios de geolocalizacion no estan disponibles")
}
function success(position){
     let latitude = position.coords.latitude;
     let longitude = position.coords.longitude;

    let map = L.map("cajaMap",{
        center:[latitude,longitude],
        zoom:14
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: "RelaxSolutions"}).addTo(map);

    let control = L.Routing.control({
        waypoints:[
            L.latLng(latitude,longitude),
            L.latLng(59.7871996,10.8316565)
        ],
        language:"es",

    }).addTo(map);
}

function error(){
    let map = L.map("cajaMap",{
        center:[59.7871996,10.8316565],
        zoom:14
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: "RelaxSolutions"}).addTo(map);

}



