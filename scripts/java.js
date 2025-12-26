let enlaces = document.querySelectorAll('.navigationBarList li a');

enlaces.forEach((element) => {
    element.addEventListener('click', (event) => {
        console.log(event.target)
        enlaces.forEach((link) => {
            link.classList.remove('activo')
        })
        event.target.classList.add('activo');
    })

});














