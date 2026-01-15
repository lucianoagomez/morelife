import styles from './Turno.module.css';

const Turno = ({id, date, time, status}) => {
  return (
    <div className={styles.appointmentCard}>
        <div className={styles.appointmentHeader}>
        <h2>Turno #{id}</h2>
        <span className={status === 'Active' ? styles.activeStatus : styles.inactiveStatus}>{status}</span>
        </div>
        <div className={styles.appointmentDetails}>
            <p><strong>Fecha:</strong> {date}</p>
            <p><strong>Hora:</strong> {time}</p>
        </div>
    </div>
  );
}
export default Turno;