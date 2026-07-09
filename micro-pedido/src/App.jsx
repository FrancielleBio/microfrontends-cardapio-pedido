import React, { useEffect, useMemo, useState } from 'react';
import './styles.css';

function PedidoApp() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    function adicionarItem(event) {
      const prato = event.detail;

      setItens((listaAtual) => [
        ...listaAtual,
        {
          ...prato,
          itemId: crypto.randomUUID ? crypto.randomUUID() : `${prato.id}-${Date.now()}`
        }
      ]);
    }

    window.addEventListener('adicionar-pedido', adicionarItem);

    return () => {
      window.removeEventListener('adicionar-pedido', adicionarItem);
    };
  }, []);

  const total = useMemo(() => {
    return itens.reduce((soma, item) => soma + item.preco, 0);
  }, [itens]);

  function removerItem(itemId) {
    setItens((listaAtual) => listaAtual.filter((item) => item.itemId !== itemId));
  }

  return (
    <section className="micro-card pedido-card">
      <div className="section-header pedido-header">
        <div>
          <span className="micro-label pedido-label">Micro Pedido</span>
          <h2>Pedido</h2>
        </div>
        <p>Porta 3002</p>
      </div>

      {itens.length === 0 ? (
        <div className="pedido-vazio">
          <strong>Nenhum item adicionado.</strong>
          <p>Escolha um prato no cardápio para montar o pedido.</p>
        </div>
      ) : (
        <div className="pedido-lista">
          {itens.map((item) => (
            <article className="pedido-item" key={item.itemId}>
              <div>
                <h3>{item.nome}</h3>
                <p>
                  {item.preco.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
              <button type="button" onClick={() => removerItem(item.itemId)}>
                Remover
              </button>
            </article>
          ))}
        </div>
      )}

      <footer className="total-box">
        <span>Total do pedido</span>
        <strong>
          {total.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}
        </strong>
      </footer>
    </section>
  );
}

export default PedidoApp;
