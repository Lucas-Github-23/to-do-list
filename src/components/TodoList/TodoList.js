import React, { useMemo } from 'react';
import TodoItem from '../TodoItem/TodoItem';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './TodoList.module.css';

function TodoList({ todos, filter, toggleTodo, deleteTodo }) {
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <ul className={styles.todoList}>
      <AnimatePresence>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))
        ) : (
          <motion.li
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={styles.emptyMessage}
          >
            Nenhuma tarefa por aqui!
          </motion.li>
        )}
      </AnimatePresence>
    </ul>
  );
}

export default TodoList;
