const formGasto = document.getElementById("formGasto");
const tablaGastos = document.getElementById("tablaGastos");
const totalHTML = document.getElementById("total");
const mensaje = document.getElementById("mensaje");

let gastos = JSON.parse(localStorage.getItem("gastos")) || [];



mostrarGastos();



formGasto.addEventListener("submit", function (e) {

    e.preventDefault();

    const concepto = document.getElementById("concepto").value.trim();
    const categoria = document.getElementById("categoria").value;
    const monto = Number(document.getElementById("monto").value);

    if (
        concepto === "" ||
        categoria === "" ||
        monto <= 0
    ) {
        mensaje.textContent = "Complete todos los campos correctamente";
        mensaje.style.color = "red";
        return;
    }

    const gasto = {
        id: Date.now(),
        concepto,
        categoria,
        monto
    };

    gastos.push(gasto);

    guardarDatos();

    mostrarGastos();

    formGasto.reset();

    mensaje.textContent = "Gasto agregado correctamente";
    mensaje.style.color = "green";
});



function mostrarGastos() {

    tablaGastos.innerHTML = "";

    gastos.forEach(gasto => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${gasto.concepto}</td>
            <td>${gasto.categoria}</td>
            <td>$${gasto.monto}</td>
            <td>
                <button
                    class="eliminar"
                    onclick="eliminarGasto(${gasto.id})">
                    Eliminar
                </button>
            </td>
        `;

        tablaGastos.appendChild(fila);

    });

    calcularTotal();
}



function calcularTotal() {

    const total = gastos.reduce((acum, gasto) => {
        return acum + gasto.monto;
    }, 0);

    totalHTML.textContent = total;
}



function eliminarGasto(id) {

    gastos = gastos.filter(gasto => gasto.id !== id);

    guardarDatos();

    mostrarGastos();
}



function guardarDatos() {

    localStorage.setItem(
        "gastos",
        JSON.stringify(gastos)
    );
}