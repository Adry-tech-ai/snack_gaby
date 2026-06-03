"use client";

import styles from "./Win_panel_gerente.module.css";

export default function Win_panel_gerente() {
  return (
    <div className={styles.screen}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <img src="/logoSnack.png" alt="Snack Gaby" className={styles.headerLogo} />
          <span className={styles.headerTitle}>Gestión Snack</span>
        </div>
      </header>

      {/* Body */}
      <main className={styles.body}>
        <p className={styles.hola}>Hola de nuevo,</p>
        <h1 className={styles.h1}>Panel de Inicio</h1>

        {/* Ventas del día */}
        <section className={styles.cardBig}>
          <div className={styles.cardBigTop}>
            <div className={styles.cardBigLabel}>
              <img className={styles.cardIcon} src="/file.svg" alt="" aria-hidden="true" />
              <span>Ventas del día</span>
            </div>

            {/* decor */}
            <div className={styles.cardBigDeco} aria-hidden="true" />
          </div>

          <div className={styles.cardBigAmount}>Bs. 1,250</div>

          <div className={styles.cardBigDelta}>
            <span className={styles.deltaArrow} aria-hidden="true">↗</span>
            <span>+12% vs ayer</span>
          </div>
        </section>

        {/* 2 mini cards */}
        <section className={styles.grid2}>
          <div className={styles.cardMini}>
            <div className={[styles.miniIconWrap, styles.miniIconOrange].join(" ")}>
              <img src="/IconPedidos.svg" alt="" aria-hidden="true" className={styles.miniIcon} />
            </div>

            <div className={styles.miniLabel}>Pedidos</div>
            <div className={styles.miniValue}>45</div>
          </div>

          <div className={styles.cardMini}>
            <div className={[styles.miniIconWrap, styles.miniIconYellow].join(" ")}>
              <span className={styles.star} aria-hidden="true">★</span>
            </div>

            <div className={styles.miniLabel}>Más vendido</div>
            <div className={styles.miniValueSmall}>Burger Clásica</div>
          </div>
        </section>

        {/* Cliente top */}
        <section className={styles.cardRow}>
          <div className={styles.rowLeft}>
            <div className={styles.avatarCircle}>
              <span aria-hidden="true" className={styles.avatarIcon}>👤</span>
            </div>
            <div>
              <div className={styles.rowLabel}>Cliente top</div>
              <div className={styles.rowTitle}>Juan P.</div>
            </div>
          </div>

          <div className={styles.rowRight}>
            <div className={styles.rowLabelRight}>8 pedidos</div>
            <div className={styles.stars} aria-hidden="true">★★★</div>
          </div>
        </section>

        {/* Promociones */}
        <section className={styles.sectionHeader}>
          <h2 className={styles.h2}>Promociones activas</h2>
          <span className={styles.badgeTotal}>1 TOTAL</span>
        </section>

        <section className={styles.promoCard}>
          <div className={styles.promoLeft}>
            <div className={styles.promoIconWrap}>
              <span className={styles.promoTicket} aria-hidden="true">🎟</span>
            </div>
            <div>
              <div className={styles.promoTitle}>2x1 Martes</div>
              <div className={styles.promoSub}>Cualquier Burger Clásica</div>
            </div>
          </div>

          <span className={styles.badgeActive}>ACTIVA</span>
        </section>

        {/* Últimos pedidos */}
        <section className={styles.sectionHeader}>
          <h2 className={styles.h2}>Últimos Pedidos</h2>
          <button className={styles.linkBtn} type="button">Ver todos</button>
        </section>

        <section className={styles.orderCard}>
          <div className={styles.orderLeft}>
            <div className={[styles.orderStatus, styles.statusOk].join(" ")}>
              ✓
            </div>
            <div>
              <div className={styles.orderTitle}>Mesa 4 - #4502</div>
              <div className={styles.orderSub}>Hace 2 min</div>
            </div>
          </div>
          <div className={styles.orderPrice}>Bs. 42.50</div>
        </section>

        <section className={styles.orderCard}>
          <div className={styles.orderLeft}>
            <div className={[styles.orderStatus, styles.statusClock].join(" ")}>
              ⏱
            </div>
            <div>
              <div className={styles.orderTitle}>Delivery - #4501</div>
              <div className={styles.orderSub}>En cocina</div>
            </div>
          </div>
          <div className={styles.orderPrice}>Bs. 18.20</div>
        </section>
      </main>

      {/* Tab Bar */}
      <nav className={styles.tabbar} aria-label="Navegación">
        <button className={[styles.tabItem, styles.tabActive].join(" ")} type="button">
          <img src="/IconInicio.svg" alt="" aria-hidden="true" className={styles.tabIcon} />
          <span>Inicio</span>
        </button>

        <button className={styles.tabItem} type="button">
          <img src="/IconPedidos.svg" alt="" aria-hidden="true" className={styles.tabIcon} />
          <span>Pedidos</span>
        </button>

        <button className={styles.tabItem} type="button">
          <img src="/IconProductos.svg" alt="" aria-hidden="true" className={styles.tabIcon} />
          <span>Productos</span>
        </button>

        <button className={styles.tabItem} type="button">
          <img src="/IconReportes.svg" alt="" aria-hidden="true" className={styles.tabIcon} />
          <span>Reportes</span>
        </button>

        <button className={styles.tabItem} type="button">
          <img src="/IconQr.svg" alt="" aria-hidden="true" className={styles.tabIcon} />
          <span>Ajustes</span>
        </button>
      </nav>
    </div>
  );
}