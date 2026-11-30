async function buscarCEP(cep) {
  const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  if (!response.ok) {
    throw new Error(response.status);
  }
  const dados = await response.json();

  return dados;
}
function verificandoCEP(cepe) {
  const cep = cepe.trim().replace('-','');
  const padrao = /^\d{8}$/;

  if (!padrao.test(cep)) {
    return false
  }
  return cep
}
function showDate() {
  document.querySelector("#btn").addEventListener("click", async () => {
    try {
      const cep = document.querySelector("#cep").value;
      const CEPcerto = verificandoCEP(cep)
      if (!CEPcerto) {
        alert('CEP inválido')
        return
      }
      const street = document.querySelector("#street");
      const neighborhood = document.querySelector("#neighborhood");
      const state = document.querySelector("#state");
      const city = document.querySelector("#city");
      const dados = await buscarCEP(CEPcerto);
      if (dados.erro == true) {
        alert("CEP não encontrado");
        return;
      }
      street.value = dados.logradouro;
      neighborhood.value = dados.bairro;
      state.value = dados.estado;
      city.value = dados.localidade;
    } catch (erro) {
      alert("não foi possível consultar CEP");
    }
  });
}
showDate()