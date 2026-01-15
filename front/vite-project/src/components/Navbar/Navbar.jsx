import styles from "./Navbar.module.css";
import logoImg from "../../assets/logo.png"; 
import { Link } from "react-router-dom";
import { useContext } from "react"; // 1. Importar useContext
import { UsersContext } from "../../Context/UsersContext.jsx"

const Navbar = () => {
  const { user } = useContext(UsersContext);
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoBox}>
        <div className={styles.logoContainer}>
          <img src={logoImg} alt="Logo MoreLife" className={styles.logoImg} />
          <h1 className={styles.brandName}>
            Sanatorio<span className={styles.brandLife}>MoreLife</span>
          </h1>
        </div>
      </div>

      <ul className={styles.links}>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/especialidades">ESPECIALIDADES</Link></li>
        <li><Link to="/nosotros">SOBRE NOSOTROS</Link></li>
        <li><Link to="/contacto">CONTACTO</Link></li>
        <li>
          <Link to="/turnos" className={styles.turnosBtn}>
            Portal de Turnos
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;