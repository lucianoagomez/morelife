import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.icon}>🏥</div>
        <h1 className={styles.title}>404</h1>
        <h2 className={styles.subtitle}>Página No Encontrada</h2>
        <p className={styles.text}>
          Lo sentimos, la sección que buscas no existe o ha sido movida dentro del portal del <strong>Sanatorio Morelife</strong>.
        </p>
        <Link to="/" className={styles.button}>
          VOLVER AL INICIO
        </Link>
      </div>
    </div>
  );
};

export default NotFound;