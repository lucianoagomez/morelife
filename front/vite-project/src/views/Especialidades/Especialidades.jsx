import styles from './Especialidades.module.css';

const Especialidades = () => {
  const servicios = [
    { title: 'Cardiología', desc: 'Cuidado integral del corazón con tecnología de diagnóstico avanzada.', icon: '❤️' },
    { title: 'Pediatría', desc: 'Atención especializada para el crecimiento y salud de los más pequeños.', icon: '👶' },
    { title: 'Guardia 24hs', desc: 'Emergencias médicas con atención inmediata todos los días del año.', icon: '🚨' },
    { title: 'Traumatología', desc: 'Especialistas en lesiones óseas y musculares con centro de rehabilitación.', icon: '🦴' },
    { title: 'Ginecología', desc: 'Control y seguimiento integral de la salud de la mujer.', icon: '👩‍⚕️' },
    { title: 'Diagnóstico', desc: 'Laboratorio y diagnóstico por imágenes de alta resolución.', icon: '🔬' },
    { title: 'Oftalmología', desc: 'Cuidado de la visión, cirugías correctivas y control preventivo.', icon: '👁️' },
    { title: 'Nutrición', desc: 'Planes alimenticios personalizados para mejorar tu calidad de vida.', icon: '🥗' },
    { title: 'Dermatología', desc: 'Especialistas en el cuidado, diagnóstico y tratamiento de la piel.', icon: '✨' },
  ];

  return (
    <div className={styles.container}>
      <section className={styles.header}>
        <h1>Nuestras Especialidades</h1>
        <p>Excelencia médica en cada una de nuestras áreas de atención.</p>
      </section>

      <section className={styles.grid}>
        {servicios.map((ser, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.icon}>{ser.icon}</div>
            <h3>{ser.title}</h3>
            <p>{ser.desc}</p>
            {/* El botón por ahora solo es visual o podrías poner un alert */}
            <button 
              className={styles.btnInfo} 
              onClick={() => alert(`Próximamente más información sobre ${ser.title}`)}
            >
              Ver más
            </button>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Especialidades;