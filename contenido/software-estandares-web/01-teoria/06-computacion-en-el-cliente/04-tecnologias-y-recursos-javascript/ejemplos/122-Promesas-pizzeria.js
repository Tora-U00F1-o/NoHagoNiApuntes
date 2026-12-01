class Pizzeria {
  constructor(nombre) {
    this.nombre = nombre;
    this.menu = ["Barbacoa", "Margarita", "Tres Quesos"];
  }

  pedirPizza(sabor) {
    const resultado = document.querySelector("p");
    resultado.textContent = `📞 Pedido recibido: ${sabor}`;
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (this.menu.includes(sabor)) {
          resolve(`🍕 Tu pizza de ${sabor} está lista`);
        } else {
          reject(`❌ Lo siento, no tenemos pizza de ${sabor}`);
        }
      }, 2000);
    });
  }

  entregarPizza(mensaje) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`✅ Pedido entregado: ${mensaje}`);
      }, 1000);
    });
  }

  procesarPedido(sabor) {
    const resultado = document.querySelector("p");
    this.pedirPizza(sabor)
      .then((mensaje) => this.entregarPizza(mensaje))
      .then((confirmacion) => {
        resultado.textContent = confirmacion;
      })
      .catch((error) => {
        resultado.textContent = error;
      });
  }
}

const miPizzeria = new Pizzeria("La Pizza Feliz");

const select = document.querySelector("select");
const boton = document.querySelector("button");

boton.addEventListener("click", () => {
  const sabor = select.value;
  miPizzeria.procesarPedido(sabor);
});
