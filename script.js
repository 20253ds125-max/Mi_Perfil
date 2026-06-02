
const boton = document.getElementById("btn-saludo");
let saludoMostrado = false;

boton.addEventListener("click", function (){
    const seccionContacto = document.getElementById("Contacto");

    if(!saludoMostrado){
        const mensaje = document.createElement("p");
        mensaje.textContent = "Gracias por visitar mi perfil, espero volvamos a vernos!";
        mensaje.style.color = "#27ae60";
        mensaje.style.fontWeight = "bold";
        seccionContacto.appendChild(mensaje);

        boton.textContent = "saludo enviado";
        boton.disabled = true;
        boton.style.backgroundColor = "#7f8c8d";

        saludoMostrado = true;

        const botonNombre = document.getElementById("btn-nombre");
        const titulo = document.querySelector("h1");

        botonNombre.addEventListener("click", function (){
            titulo.textContent = "Emiliano Hernandez";
        });
    }
});