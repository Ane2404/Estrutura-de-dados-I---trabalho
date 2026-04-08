
const minhaFila = new Fila(5);// capacidade de 5 valores

function adicionarElemento() {
  const nome = document.getElementById("txtnovoNome");//recebe os dados inseridos no input de nome
  const cpf = document.getElementById("txtnovoCPF");//recebe os dados inseridos no input de cpf
  const data = obterDataAtual();//utiliza do método responsável por saber a data do momento do cadastro
  const hora = obterHoraAtual();//utiliza do método responsável por saber a hora do momento do cadastro
  const novoAtendimento =
    new Atendimento(nome.value,cpf.value,data,hora); //criando um nome objeto que guarda todos os valores anteriores
  if (minhaFila.enqueue(novoAtendimento)) { // se minhaFila recebe novo atendimento
    mostrarFila(); // mostrar a fila
    nome.value=""; // clear input
    cpf.value = "";
    nome.focus();//foco no nome
  } else { 
    alert("Fila cheia!");
  }
}

  function mostrarFila(){
    const filaElemento = document.getElementById("listFila");//pega o local que vai mostrar os dados
    filaElemento.innerHTML="";
    for(let item of minhaFila){//for each para todos os elementos da fila, funciona apenas por conta d iterador que implementamos nela
      const listItem = document.createElement("li");// criando uma linha da lista
      listItem.textContent = item;//chama toString
      filaElemento.appendChild(listItem); //adiciona no html
    }
  }

    function removerElemento(){
      let removido = minhaFila.dequeue();
      const comentRemocao = document.getElementById("mensagem-remocao");
      if(removido===null)
        alert("Fila vazia");
      else{
        alert("Atendido:"+removido);
        mostrarFila();
        comentRemocao.innerHTML = ("Próximo atendimento: " + removido + " Tempo de espera: " + calcularDiferencaHoras(removido.hora, obterHoraAtual()));
        //innerHTML significa injetar HTML
        localStorage.setItem('utilmoAtendimento', removido.nome);
      }

  }

  function buscarElemento(){
    const busca1 = document.getElementById("txtnovoCPF");
    const busca2 = document.getElementById("txtnovoNome");
    let encontrado = false;
    for(let atendimento of minhaFila){
      if(busca1.value=== atendimento.cpf || busca2.value === atendimento.nome){
        alert("Encontrado na fila " + atendimento);
        encontrado = true;
      }
    }
    if(!encontrado)
      alert("Pessoa não está na fila");

  }// fim funcao busca



