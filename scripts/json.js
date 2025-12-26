const contenedor1 = document.getElementById("contenedor1")

fetch("data/noticias.json")
    .then(response => response.json())
    .then(data =>{

        let contenido = ""

        data.noticias.forEach(noticia => {
            contenido += `
                    <p><strong>Tipo masaje ${noticia.id}</strong></p>
                    <h3>${noticia.titulo}</h3>
                    <p>${noticia.contenido}</p>
                    <p> <strong> Actualizado el: </strong> ${noticia.fecha}</p>
                    ${noticia.imagen ? `<img src="${noticia.imagen}" width="200px" height="200px" >` : ''}
                `
        })
        


         contenedor1.innerHTML = contenido
    })

/*
fetch("../data/noticias.json")
.then(response => response.json())
.then(data => {
    let contenido = ""
    console.log(data);
    
    contenido += `
    <p>${data.usuario.name}</p>
    <p>${data.usuario.age}</p>
    `
    data.usuarios.forEach(usuario =>{
        contenido +=`<p>${usuario.name}</p>
        <p>${usuario.age}</p>`
    })

    data.usuariosHobbies.forEach(usuario =>{
        contenido += `
            <p>${usuario.name}. Hobbies: ${usuario.hobbies.join(", ")}</p>
        `
    })

    data.usuariosObjetos.forEach(usuario=>{
        contenido += `
        <p>${usuario.name}, vive en ${usuario.adress.city}, ${usuario.adress.country}</p>`
    })

    data.clases.forEach(clase =>{
        contenido += `
        <h3>${clase.classroom}</h3>
        `

        clase.students.forEach(estudiante =>
            {
            contenido +=`<p>${estudiante.name}</p>`
            })
      
    })



    contenedor1.innerHTML = contenido
})
*/