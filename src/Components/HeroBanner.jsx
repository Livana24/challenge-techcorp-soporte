import React from "react";
import styles from "./HeroBanner.module.css";

export const HeroBanner = () => {
  return (
    <section className={styles.heroContainer} aria-label="Banner principal">
      {/* Imagen optimizada en lugar de video pesado para acelerar el primer pintado */}
      <img
        src="/hero-banner.webp"
        alt="Moda e indumentaria para hombres, mujeres y niños"
        fetchPriority="high"
        decoding="async"
        className={styles.backgroundVideo}
      />

      {/* Capa oscura semitransparente */}
      <div className={styles.overlay} aria-hidden="true"></div>

      {/* Contenido de texto */}
      <div className={styles.content}>
        <h1 className={styles.title}>¡Bienvenidos a tu Tienda de Indumentaria!</h1>
        <p className={styles.subtitle}>
          Encuentra las últimas tendencias en moda para hombres, mujeres y niños.
        </p>
      </div>
    </section>
  );
};



