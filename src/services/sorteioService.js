// Estratégia de sorteio
class SortearStrategy {
  sortear(dados) {
    throw new Error("O método sortear precisa ser implementado.");
  }
}

// Contexto do sorteio
class SorteioContext {
  setDados(dados) {
    this.dados = dados;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  sortear() {
    if (!this.strategy) {
      throw new Error("Nenhuma estratégia de sorteio foi definida.");
    }

    return this.strategy.sortear(this.dados);
  }
}

// Estratégia concreta: sorteio em lista
class SortearLista extends SortearStrategy {
  sortear(participantes) {
    if (!participantes?.length) {
      throw new Error("A lista de participantes está vazia.");
    }

    const arrayAleatorio = new Uint32Array(1);
    const limite = 2 ** 32;
    const maximoAceito = limite - (limite % participantes.length);

    let numero;

    do {
      window.crypto.getRandomValues(arrayAleatorio);
      numero = arrayAleatorio[0];
    } while (numero >= maximoAceito);

    const indice = numero % participantes.length;
    const ganhador = participantes[indice];

    return { ganhador, indice };
  }
}

// Contexto concreto
class SorteioAtendentes extends SorteioContext {}

// Função pública
export function sortear(lista) {
  const sorteio = new SorteioAtendentes();
  const estrategia = new SortearLista();

  sorteio.setDados(lista);
  sorteio.setStrategy(estrategia);

  return sorteio.sortear();
}
