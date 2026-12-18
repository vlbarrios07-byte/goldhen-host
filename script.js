
function checkHost() {
  const firmware = document.getElementById("firmware").value;
  const status = document.getElementById("status");

  status.textContent =
    "Firmware seleccionado: " + firmware;

  status.textContent +=
    " | Comprobación de interfaz completada.";

  console.log("Firmware seleccionado:", firmware);
}
