/* ex. 
  const servicoDePagamento = new ServicoDePagamento();
  servicoDePagamento.pagar('0987-7656-3475', 'Samar', 156.87);
  console.log(servicoDePagamento.consultarUltimoPagamento());
  {
     codigoBarras: '0987-7656-3475',
     empresa: 'Samar',
     valor: 56.87,
     categoria: 'cara'
  }*/

     import ServicoBancarioPagamentosEConsulta from '../src/servicoBancarioPagamentosEConsulta.js';
import assert from 'node:assert';

describe('Classe de Servico de Pagamento Bancário', () => {
    it('Validar que é realizado o pagamento e que é possível consultar o último pagamento', function() {
        // Arrange
        const servicoBancarioDePagamento = new ServicoBancarioPagamentosEConsulta();

        // Act
        servicoBancarioDePagamento.pagar('1000-2000-3000', 'PaulaCosmeticos', 50.00);
        const pagamentos = servicoBancarioDePagamento.consultar();
        const meuPagamento = pagamentos.at(-1);

        // Assert
        assert.equal(meuPagamento.codigoBarras, '1000-2000-3000');
        assert.equal(meuPagamento.empresa, 'PaulaCosmeticos');
        assert.equal(meuPagamento.valor, 50.00);
        console.log(servicoBancarioDePagamento.consultar(-1));
    });
});