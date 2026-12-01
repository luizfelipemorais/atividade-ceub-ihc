const form = document.getElementById('form-media');
const resultado = document.getElementById('resultado');

function notaValida(input) {
  const valor = input.value.trim();
  const n = Number(valor);
  const ok = valor !== '' && !isNaN(n) && n >= 0 && n <= 10;
  input.classList.toggle('is-invalid', !ok);
  input.classList.toggle('is-valid', ok);
  return ok;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  resultado.innerHTML = '';

  const n1 = document.getElementById('nota1');
  const n2 = document.getElementById('nota2');

  const ok1 = notaValida(n1);
  const ok2 = notaValida(n2);
  if (!ok1 || !ok2) return;

  const media = (Number(n1.value) + Number(n2.value)) / 2;
  const aprovado = media >= 7;

  resultado.innerHTML =
    '<div class="alert ' + (aprovado ? 'alert-success' : 'alert-danger') + '" role="alert">' +
    'Média: <strong>' + media.toFixed(1) + '</strong> — ' +
    (aprovado ? 'Aprovado(a)' : 'Reprovado(a)') +
    '</div>';
});
