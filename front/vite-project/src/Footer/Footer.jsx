import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>Sanatorio Morelife</h3>
          <p>Cuidando tu salud con excelencia y compromiso humano.</p>
        </div>

        <div className={styles.section}>
          <h4>Contacto</h4>
          <p>📍 Av. Tornello 123, Ciudad de Córdoba</p>
          <p>📞 Central de Turnos: 0800-555-1234</p>
          <p>✉️ info@sanatoriomorelife.com</p>
        </div>

        <div className={styles.section}>
          <h4>Redes Sociales</h4>
          <div className={styles.socials}>
            <span>Facebook</span>
            <span>Instagram</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; 2026 Sanatorio Morelife. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;