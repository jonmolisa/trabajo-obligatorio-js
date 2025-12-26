/*
Este es el js que swiper proporciona pero me daba error,no se veian las img
lo he corregido con la ayuda de grøk IA com se ve en la parte de abajo

var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      grid: {
        rows: 2,
      },
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
    */



    // galeria.js
document.addEventListener("DOMContentLoaded", function () {
  var swiper = new Swiper(".mySwiper",{
    slidesPerView: 3, //3 diapositivas por fila
    grid:{
      rows:2, // 2filas
      fill:"row", // Llena las diaposotivas por fila

    },
    spaceBetween: 30, // espacio entre diapositivas
    pagination: {
      el:".swiper-pagination",
      clickable: true, //puntos de pagincion clicables
    },
    breakpoints: {
      //ajustes para pantallas mas pequenas
      320:{
        slidesPerView: 1,// 1 diapositiva en moviles
        grid:{
          rows:1,//fila en moviles
        },
        spaceBetween:10,
      },
      640: {
        slidesPerView:2, // 2diapositivas en tabletas
        grid:{
          rows: 2,
        },
        spaceBetween:20,
      },
      1024:{
        slidesPerView:5, // 3 diapositivas en ecritorio
        grid:{
          rows: 2,
        },
        spaceBetween:30,
      },
    },
  });
});