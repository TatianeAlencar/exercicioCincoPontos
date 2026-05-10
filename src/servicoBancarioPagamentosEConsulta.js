/*Crie uma classe que possua dois métodos: um para realizar pagamento e outro para consultar o último pagamento.
Pagamentos serão armazenados como objetos Javascript dentro de uma lista de pagamentos. 
Cada pagamento terá as propriedades: Código de Barras, Empresa e Valor. Quando um pagamento for realizado e o valor
for maior que 100.00, o pagamento também terá a propriedade 'categoria' preenchida pela função como 'cara', 
caso contrário, a propriedade 'categoria' será preenchida pela função como 'padrão'. O método de consultar trará 
apenas o último pagamento.*/
  
 
     
  export default class ServicoBancarioPagamentosEConsulta {
  #pagamentos
  
  constructor() { 
    this.#pagamentos = [];
  }
  
  pagar(codigoDeBarras, empresa, valor) { 

    let categoria;
        if (valor > 100) {
        categoria = 'cara';
    } 
        else {
        categoria = 'padrão';
    }
                
    this.#pagamentos.push({
      codigoBarras: codigoDeBarras,
      empresa: empresa,
      valor: valor,
      categoria: categoria

    });
  }

  consultar() {
    return this.#pagamentos;

  };
 }