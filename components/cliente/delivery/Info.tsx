import  "@/components/cliente/delivery/Info.css";

function Info() {
  return (
    <div className="phone-frame">
    <div className="screen">
 
      <div className="header">
        <button className="back-btn" aria-label="Volver">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <h1 className="header-title">Resumen de Compra</h1>
      </div>
 

      <div className="content">
 

        <div className="card">
          <div className="card-header">
            <span className="card-label">COMPRA</span>
            <button className="edit-btn">EDITAR</button>
          </div>
          <div className="divider"></div>
          <ul className="item-list">
            <li className="item">
              <span className="item-name">Hamburguesa simple</span>
              <span className="item-qty">3x</span>
            </li>
            <li className="item">
              <span className="item-name">Salchipapa</span>
              <span className="item-qty">6x</span>
            </li>
            <li className="item">
              <span className="item-name">Coca-Cola</span>
              <span className="item-qty">6x</span>
            </li>
            <li className="item">
              <span className="item-name">Picadito</span>
              <span className="item-qty">1x</span>
            </li>
          </ul>
        </div>
 
        <div className="card">
          <div className="card-header">
            <span className="card-label">FORMA DE PAGO</span>
            <button className="edit-btn">EDITAR</button>
          </div>
          <div className="divider"></div>
          <div className="payment-info">
            <p className="payment-type">Tarjeta de Crédito</p>
            <div className="payment-card-row">
              <span className="payment-card-name">Mastercad **** 6529</span>
            </div>
          </div>
        </div>

        <div className="card card-total">
          <div className="card-header">
            <span className="card-label">TOTAL</span>
          </div>
          <div className="divider"></div>
          <p className="total-amount">55.00 Bs.</p>
        </div>
 
      </div>
 
      <div className="footer">
        <button className="buy-btn">COMPRAR</button>
      </div>
 
    </div>
  </div>
  )
}

export default Info