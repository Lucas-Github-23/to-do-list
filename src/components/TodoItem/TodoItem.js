import React from 'react';
import { FaRegCircle, FaRegCheckCircle, FaTrash } from 'react-icons/fa';
import { motion } from 'framer-motion';
import styles from './TodoItem.module.css';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  const itemVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <motion.li
      layout
      variants={itemVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={styles.todoItem}
    >
      <button
        className={`${styles.checkButton} ${todo.completed ? styles.completed : ''}`}
        onClick={() => toggleTodo(todo.id)}
        aria-label={todo.completed ? 'Marcar como não concluída' : 'Marcar como concluída'}
      >
        {todo.completed ? <FaRegCheckCircle /> : <FaRegCircle />}
      </button>
      <span className={`${styles.text} ${todo.completed ? styles.textCompleted : ''}`}>
        {todo.text}
      </span>
      <button
        className={styles.deleteButton}
        onClick={() => deleteTodo(todo.id)}
        aria-label="Deletar tarefa"
      >
        <FaTrash />
      </button>
    </motion.li>
  );
}

export default TodoItem;
