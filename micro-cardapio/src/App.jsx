import React from 'react';
import './styles.css';

const pratos = [
  {
    id: 1,
    nome: 'Risoto de Cogumelos',
    descricao: 'Arroz cremoso com cogumelos frescos, parmesão e ervas finas.',
    preco: 42.9
  },
  {
    id: 2,
    nome: 'Hambúrguer Artesanal',
    descricao: 'Pão brioche, carne 180g, queijo cheddar, salada e molho da casa.',
    preco: 34.5
  },
  {
    id: 3,
    nome: 'Salada Mediterrânea',
    descricao: 'Folhas verdes, tomate, pepino, azeitonas, grão-de-bico e molho cítrico.',
    preco: 28.0
  },
  {
    id: 4,
    nome: 'Lasanha da Casa',
    descricao: 'Massa fresca com molho bolonhesa, queijo e gratinado especial.',
    preco: 39.9
  }
];

function CardapioApp() {
  function adicionarAoPedido(prato) {
    window.dispatchEvent(
      new CustomEvent('adicionar-pedido', {
        detail: prato
      })
    );
  }

  return (
    <section className="micro-card cardapio-card">
      <div className="section-header">
        <div>
          <span className="micro-label">Micro Cardápio</span>
          <h2>Cardápio</h2>
        </div>
        <p>Porta 3001</p>
      </div>

      <div className="pratos-lista">
        {pratos.map((prato) => (
          <article className="prato" key={prato.id}>
            <div>
              <h3>{prato.nome}</h3>
              <p>{prato.descricao}</p>
              <strong>
                {prato.preco.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </strong>
            </div>

            <button type="button" onClick={() => adicionarAoPedido(prato)}>
              Adicionar ao pedido
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CardapioApp;
