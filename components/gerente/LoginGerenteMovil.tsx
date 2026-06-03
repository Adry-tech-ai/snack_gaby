"use client";

import styles from "./LoginGerenteMovil.module.css";

type Props = {
  versionText?: string;
};

export default function LoginGerenteMovil({
  versionText = "v2.4.0 — Modo Administrador",
}: Props) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // aquí luego conectan auth si hace falta
  }

  return (
    <div className={styles.screen}>
      <main className={styles.container}>
        <div className={styles.brand}>
          {/* Cambia src por tu logo real en /public. Ej: /logo.png o /snackgaby.png */}
          <img src="/logoSnack.png" alt="Snack Gaby" className={styles.logo} />

          <h1 className={styles.title}>Gestión Snack</h1>
          <p className={styles.subtitle}>Panel de Administración</p>
        </div>

        <section className={styles.card}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label} htmlFor="usuario">
              Usuario
            </label>

            <div className={styles.inputWrap}>
              <span className={styles.leftIcon} aria-hidden="true">
                {/* icono usuario */}
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    fill="currentColor"
                    d="M12 12a4 4 0 1 0-4-4a4 4 0 0 0 4 4m0 2c-4.42 0-8 2-8 4.5V21h16v-2.5c0-2.5-3.58-4.5-8-4.5"
                  />
                </svg>
              </span>

              <input
                id="usuario"
                name="usuario"
                className={styles.input}
                placeholder="manager_01"
                autoComplete="username"
              />
            </div>

            <label className={styles.label} htmlFor="password">
              Contraseña
            </label>

            <div className={styles.inputWrap}>
              <span className={styles.leftIcon} aria-hidden="true">
                {/* icono candado */}
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    fill="currentColor"
                    d="M12 17a2 2 0 0 0 2-2a2 2 0 0 0-4 0a2 2 0 0 0 2 2m6-7h-1V8a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2M9 8a3 3 0 0 1 6 0v2H9z"
                  />
                </svg>
              </span>

              <input
                id="password"
                name="password"
                type="password"
                className={styles.input}
                placeholder="••••••••"
                autoComplete="current-password"
              />

              <button
                type="button"
                className={styles.eyeBtn}
                aria-label="Ver contraseña (solo UI)"
                title="Ver contraseña (solo UI)"
              >
                {/* icono ojo */}
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    fill="currentColor"
                    d="M12 5c-7 0-10 7-10 7s3 7 10 7s10-7 10-7s-3-7-10-7m0 12a5 5 0 1 1 5-5a5 5 0 0 1-5 5m0-8a3 3 0 1 0 3 3a3 3 0 0 0-3-3"
                  />
                </svg>
              </button>
            </div>

            <button type="button" className={styles.forgot}>
              Olvidé mi contraseña
            </button>

            <button type="submit" className={styles.submit}>
              <span>Entrar</span>
              <img
                src="/IconEntrar.svg"
                alt=""
                aria-hidden="true"
                className={styles.submitIconImg}
              />
            </button>
          </form>
        </section>

        <footer className={styles.footer}>{versionText}</footer>
      </main>
    </div>
  );
}