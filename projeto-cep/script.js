const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");
const limpar = document.getElementById("limpar");

// 🔹 Buscar CEP enquanto digita
cep.addEventListener("input", () => {
  let cepLimpo = cep.value.replace(/\D/g, "");

  if (cepLimpo.length === 8) {
    buscarCEP(cepLimpo);
  }

  salvarDados();
});

function buscarCEP(cepValor) {
  fetch(`https://viacep.com.br/ws/${cepValor}/json/`)
    .then(resposta => resposta.json())
    .then(dados => {
      if (dados.erro) {
        alert("CEP não encontrado");
        return;
      }

      rua.value = dados.logradouro;
      bairro.value = dados.bairro;
      cidade.value = dados.localidade;
      estado.value = dados.uf;

      salvarDados();
    })
    .catch(() => alert("Erro ao buscar o CEP"));
}

// 🔹 Salvar no localStorage
function salvarDados() {
  const endereco = {
    cep: cep.value,
    rua: rua.value,
    bairro: bairro.value,
    cidade: cidade.value,
    estado: estado.value
  };

  localStorage.setItem("endereco", JSON.stringify(endereco));
}

// 🔹 Restaurar dados ao carregar
window.onload = () => {
  const dados = localStorage.getItem("endereco");

  if (dados) {
    const endereco = JSON.parse(dados);

    cep.value = endereco.cep;
    rua.value = endereco.rua;
    bairro.value = endereco.bairro;
    cidade.value = endereco.cidade;
    estado.value = endereco.estado;
  }
};

// 🔹 Salvar alterações manuais
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", salvarDados);
});

// 🔹 Limpar tudo
limpar.addEventListener("click", () => {
  localStorage.clear();
  document.getElementById("formEndereco").reset();
});
