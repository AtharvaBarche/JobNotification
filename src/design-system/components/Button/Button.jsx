import styles from './Button.module.css';

export function Button({ variant = 'primary', type = 'button', children, ...props }) {
  const className = variant === 'primary' ? styles.primary : styles.secondary;
  return (
    <button type={type} className={`${styles.button} ${className}`} {...props}>
      {children}
    </button>
  );
}
