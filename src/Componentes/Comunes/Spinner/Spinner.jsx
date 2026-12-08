import styles from './Spinner.module.css';

export function Spinner({ texto = 'Cargando...' }) {
  return (
    <div className={styles.contenedor} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}
