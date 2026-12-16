
const subirFoto = document.getElementById("subirFoto");
const imagen = document.getElementById("imagen");

subirFoto.addEventListener("change", function() {

    const archivo = this.files[0];

    if (archivo) {
        imagen.src = URL.createObjectURL(archivo);
    }

});
