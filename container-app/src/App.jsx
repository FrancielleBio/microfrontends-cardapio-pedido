import React, { Suspense } from 'react';

const CardapioApp = React.lazy(() => import('cardapio/CardapioApp'));
const PedidoApp = React.lazy(() => import('pedido/PedidoApp'));

function App() {
  return (
    <main className="container-page">
      <header className="hero">
        <span className="tag">Micro Frontends</span>
        <h1>Restaurante Modular</h1>
        <p>
          Aplicação container integrando os micros Cardápio e Pedido com Webpack Module Federation.
        </p>
      </header>

      <section className="apps-grid">
        <Suspense fallback={<div className="loading">Carregando cardápio...</div>}>
          <CardapioApp />
        </Suspense>

        <Suspense fallback={<div className="loading">Carregando pedido...</div>}>
          <PedidoApp />
        </Suspense>
      </section>
    </main>
  );
}

export default App;
