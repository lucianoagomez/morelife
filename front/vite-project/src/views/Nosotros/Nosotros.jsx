import styles from './Nosotros.module.css';

const Nosotros = () => {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1>Nuestra Historia</h1>
        <p>Más de 40 años cuidando la salud de nuestra comunidad.</p>
      </section>

      <section className={styles.content}>
        <div className={styles.historiaText}>
          <h2>Lider en Trayectoria</h2>
          <p>
            Fundado en 1980 en el corazón de Córdoba, el <strong>Sanatorio Morelife</strong> comenzó como un sueño 
            de brindar atención médica de excelencia con un profundo sentido humano. En sus inicios, contábamos con 
            una infraestructura modesta pero un equipo de profesionales con una visión inquebrantable: 
            transformar la salud de nuestra región.
          </p>
          <p>
            A lo largo de las décadas, hemos crecido y evolucionado, incorporando tecnología de punta y ampliando 
            nuestras especialidades médicas. Hoy, somos un referente en atención sanitaria, reconocidos por nuestra 
            calidad, innovación y compromiso con cada paciente que confía en nosotros.
          </p>
          <p>
            Nuestro viaje ha sido posible gracias a la dedicación de nuestro equipo y al apoyo incondicional de la 
            comunidad. Miramos hacia el futuro con la misma pasión y compromiso que nos ha guiado desde el primer día, 
            siempre enfocados en ofrecer cuidado integral y humanizado.
          </p>
        </div>

        <div className={styles.comparativa}>
          {/* Tarjeta del Pasado */}
          <div className={styles.card}>
            <div className={styles.imagePlaceholderOld}>
              <span>Foto Antigua: 1980</span>
            </div>
            <div className={styles.cardText}>
              <h3>Nuestros Inicios</h3>
              <p>Comenzamos con solo 2 especialidades y un equipo de 5 profesionales comprometidos.</p>
            </div>
          </div>

          {/* Tarjeta del Presente */}
          <div className={styles.card}>
            <div className={styles.imagePlaceholderNew}>
              <span>Foto Actual: 2026</span>
            </div>
            <div className={styles.cardText}>
              <h3>Presente Moderno</h3>
              <p>Hoy contamos con tecnología de última generación y más de 50 especialistas a su servicio.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Nosotros;