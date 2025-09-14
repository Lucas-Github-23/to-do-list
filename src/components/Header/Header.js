import React from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Minhas Tarefas</h1>
      <ThemeToggle />
    </header>
  );
}

export default Header;
