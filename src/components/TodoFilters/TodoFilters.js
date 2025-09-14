import React from 'react';
import styles from './TodoFilters.module.css';

function TodoFilters({ currentFilter, setFilter, clearCompleted, activeTodosCount }) {
  return (
    <div className={styles.filtersContainer}>
      <span className={styles.itemsLeft}>{activeTodosCount} itens restantes</span>
      <div className={styles.filterButtons}>
        <button
          className={currentFilter === 'all' ? styles.active : ''}
          onClick={() => setFilter('all')}
        >
          Todas
        </button>
        <button
          className={currentFilter === 'active' ? styles.active : ''}
          onClick={() => setFilter('active')}
        >
          Ativas
        </button>
        <button
          className={currentFilter === 'completed' ? styles.active : ''}
          onClick={() => setFilter('completed')}
        >
          Concluídas
        </button>
      </div>
      <button className={styles.clearButton} onClick={clearCompleted}>
        Limpar Concluídas
      </button>
    </div>
  );
}

export default TodoFilters;
