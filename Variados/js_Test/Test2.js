function takeAndGuardName () {
  const name = document.getElementById('nameid').value
  localStorage.setItem('name', name)
  window.location.assign("Test2_1.html")
}
function showName(){
  const name = localStorage.getItem('name');
  document.querySelector('.result').textContent = `Olá ${name}, tudo bem?`
  console.log('carregando...')
}
const button = document.querySelector('#btnResult');
if (button){ button.addEventListener('click', takeAndGuardName); }
document.addEventListener('DOMContentLoaded', showName)

