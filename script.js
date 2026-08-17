console.log("Página de Henry Inzunza");


function mostrarActividad() {

    let actividad = document.getElementById("actividad");

    if (actividad.style.display === "none" ||
        actividad.style.display === "") {

        actividad.style.display = "block";

    } else {

        actividad.style.display = "none";

    }

}


function mostrarExperiencia() {

    let experiencia = document.getElementById("experiencia");

    if (experiencia.style.display === "none" ||
        experiencia.style.display === "") {

        experiencia.style.display = "block";

    } else {

        experiencia.style.display = "none";

    }

}


function mostrarEstudios() {

    let estudios = document.getElementById("estudios");

    if (estudios.style.display === "none" ||
        estudios.style.display === "") {

        estudios.style.display = "block";

    } else {

        estudios.style.display = "none";

    }

}


function mostrarContacto() {

    let contacto = document.getElementById("contacto");

    if (contacto.style.display === "none" ||
        contacto.style.display === "") {

        contacto.style.display = "block";

    } else {

        contacto.style.display = "none";

    }

}


function mostrarHenry() {

    let henry = document.getElementById("henry");

    if (henry.style.display === "none" ||
        henry.style.display === "") {

        henry.style.display = "block";

    } else {

        henry.style.display = "none";

    }

}
function controlarMusica() {

    let musica = document.getElementById("musica");

    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }

}
