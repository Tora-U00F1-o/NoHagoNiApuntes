
// Versión 1.0 31/10/2025 Juan Manuel Cueva Lovelle. Universidad de Oviedo

class BombillaControl {
    constructor() {
        this.$imagen = $("img").first(); // Selecciona la primera imagen
        this.$botones = $("input[type='button']"); // Selecciona todos los botones
        this.inicializarEventos();
    }

    inicializarEventos() {
        this.$botones.eq(0).on("click", () => this.ocultar()); // Primer botón
        this.$botones.eq(1).on("click", () => this.mostrar()); // Segundo botón
    }

    mostrar() {
        this.$imagen.show();
    }

    ocultar() {
        this.$imagen.hide();
    }
}

// Instancia automática al cargar
$(document).ready(() => {
    new BombillaControl();
});
