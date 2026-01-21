import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router-dom';
import styles from './MisTurnos.module.css';
import { useContext } from 'react';
import { UsersContext } from '../../Context/UsersContext.jsx';  

function MisTurnos() {
  const [turnos, setTurnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logoutUser, cancelAppointment } = useContext(UsersContext);
  const [filtro, setFiltro] = useState('todos');
  const navigate = useNavigate();
  
  

  const handleLogout = () => {
    Swal.fire({
      title: '¿Cerrar sesión?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#003049',
      cancelButtonColor: '#ccc',
      confirmButtonText: 'Sí, cerrar sesión'
    }).then((result) => {
      if (result.isConfirmed) {
        logoutUser();
        navigate('/');
        Swal.fire('Sesión cerrada', 'Hasta pronto', 'success');
      }
    });
  };

  const cargarTurnos = async () => {
    setLoading(true);
    try {
      if (!user || !user.id) {
        throw new Error('Usuario no identificado');
      }
      
      const res = await axios.get(`http://localhost:3000/appointments/user/${user.id}`);
      
      // Acceder a res.data.data si el servidor envuelve la respuesta
      const appointmentsData = res.data.data || res.data;
      
      console.log('Turnos cargados:', appointmentsData);
      setTurnos(Array.isArray(appointmentsData) ? appointmentsData : []);
    } catch (err) {
      console.error("Error al cargar turnos", err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudieron cargar los turnos.',
        confirmButtonColor: '#d33'
      });
      setTurnos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
   if (user && user.id) {
      cargarTurnos();
    }
  }, []);


  const handleCancel = (id) => {
    Swal.fire({
      title: '¿Cancelar este turno?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#003049',
      cancelButtonColor: '#e63946',
      confirmButtonText: 'Sí, cancelar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await cancelAppointment(id);
          await cargarTurnos();
          
          Swal.fire('Cancelado', 'El turno ha sido dado de baja.', 'success');
        } catch (error) {
          console.error("Error al cancelar turno:", error);
          Swal.fire('Error', 'No se pudo cancelar el turno.', 'error');
        }
      }
    });
  };

  // Formatea una fecha ISO (yyy-mm-dd o yyyy-mm-ddTHH:MM:SSZ) sin interpretar la zona horaria
  const formatDate = (iso) => {
    if (!iso) return '';
    const datePart = iso.split('T')[0];
    const [y, m, d] = datePart.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('es-AR');
  };

const turnosFiltrados = turnos.filter(t => {
  if (filtro === 'todos') return true;
  return t.status === filtro;
});

  return (
    <div className={styles.container}>
      <div className={styles.heroSection}>
        <h1>Bienvenido, <strong>{user?.name}</strong>.</h1>
        <h2>Mis Turnos</h2>
          <div className={styles.navbarInternal}>
    {/* Grupo Izquierdo: Filtros */}
    <div className={styles.filterGroup}>
      <button 
        className={filtro === 'todos' ? styles.activeFilter : styles.filterBtn} 
        onClick={() => setFiltro('todos')}
      >
        Todos
      </button>
      <button 
        className={filtro === 'active' ? styles.activeFilter : styles.filterBtn} 
        onClick={() => setFiltro('active')}
      >
        Activos
      </button>
      <button 
        className={filtro === 'cancelled' ? styles.activeFilter : styles.filterBtn} 
        onClick={() => setFiltro('cancelled')}
      >
        Cancelados
      </button>
    </div>

    {/* Grupo Derecho: Acciones */}
    <div className={styles.actionGroup}>
      <Link to="/nuevo-turno" className={styles.btnAgendar}>+ Agendar Nuevo Turno</Link>
      <button onClick={handleLogout} className={styles.btnLogout}>Cerrar Sesión</button>
    </div>
  </div>
</div>

  

      <div className={styles.grid}>
        {loading ? (
          <p className={styles.empty}>Cargando turnos...</p>
        ) : turnosFiltrados.length === 0 ? (
          <p className={styles.empty}>No hay turnos para mostrar en esta categoría.</p>
        ) : (
          turnosFiltrados.map(t => (
            <div key={t.id} className={`${styles.card} ${t.status === 'active' ? styles.active : styles.cancelled}`}>
  
        {/* Probamos con specialty o description según lo que devuelva tu API */}
        <h3>{t.specialty || t.description || "Consulta Médica"}</h3>
  
        <div className={styles.info}>
          <p><strong>Fecha:</strong> {formatDate(t.date)}</p>
         <p><strong>Hora:</strong> {t.time} hs</p>
        </div>

         <span className={t.status === 'active' ? styles.statusActive : styles.statusInactive}>
        {t.status === 'active' ? '● ACTIVO' : '● CANCELADO'}
        </span>

        {t.status === 'active' && (
        <button onClick={() => handleCancel(t.id)} className={styles.cancelBtn}>
        Cancelar Turno
        </button>
        )}
      </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MisTurnos;