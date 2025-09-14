import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <p>© {currentYear} - Lista de Tarefas App</p>
    </footer>
  );
}

export default Footer;
