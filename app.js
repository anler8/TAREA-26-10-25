let contador = 0;


const numero = document.getElementById("contador");
const btnSumar = document.getElementById("sumar");
const btnRestar = document.getElementById("restar");
const btnResetear = document.getElementById("resetear");


btnSumar.addEventListener("click", function() {
  contador++;
  numero.textContent = contador;
});

btnRestar.addEventListener("click", function() {
  contador--;
  numero.textContent = contador;
});

btnResetear.addEventListener("click", function() {
  contador = 0;
  numero.textContent = contador;
});
