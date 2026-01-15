import { useNavigate, Link } from 'react-router-dom';
import styles from './Home.module.css';


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      {/* Sección Hero - Impacto Visual */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Tu salud, nuestra prioridad</h1>
          <p>Innovación médica y calidez humana en el corazón de Córdoba.</p>
          <div className={styles.heroButtons}>
            <Link to="/login"></Link><button className={styles.btnPrimary} onClick={() => navigate('/turnos')}>
              Sacar Turno Online
            </button>
            <button className={styles.btnSecondary} onClick={() => navigate('/especialidades')}>
              Ver Especialidades
            </button>
          </div>
        </div>
      </section>

      {/* Sección de Accesos Rápidos */}
      <section className={styles.quickAccess}>
        <div className={styles.accessCardInfo}> 
    <span className={styles.accessIcon}>🏢</span>
        <h3>Nuestras Sedes</h3>
        <p>Córdoba Capital y Alrededores</p>
        </div>
       <div className={styles.accessCardInfo} style={{borderColor: '#ff4d4d'}}>
          <span className={styles.accessIcon}>🚨</span>
          <h3>Guardia 24hs</h3>
          <p>Atención de emergencias</p>
        </div>
       <div className={styles.accessCard} onClick={() => navigate('/contacto')}>
          <span className={styles.accessIcon}>📞</span>
          <h3>Contacto</h3>
          <p>0800-555-1234</p>
        </div>
      </section>
      <section className={styles.features}>
  <h2>Comprometidos con tu bienestar</h2>
  <div className={styles.featuresGrid}>
    <div className={styles.featureItem}>
      <span className={styles.featureIcon}>🛡️</span>
      <h4>Seguridad Paciente</h4>
      <p>Protocolos internacionales de seguridad y bioseguridad.</p>
    </div>
    <div className={styles.featureItem}>
      <span className={styles.featureIcon}>⚡</span>
      <h4>Resultados Rápidos</h4>
      <p>Entrega de informes online en menos de 24 horas.</p>
    </div>
    <div className={styles.featureItem}>
      <span className={styles.featureIcon}>🤝</span>
      <h4>Obras Sociales</h4>
      <p>Trabajamos con las principales prepagas del país.</p>
    </div>
  </div>
</section>
    </div>
  );
};

export default Home;