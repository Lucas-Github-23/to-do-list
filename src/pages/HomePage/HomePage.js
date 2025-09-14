import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from '../../hooks/useLocalStorage';
import Header from '../../components/Header/Header';
import TodoForm from '../../components/TodoForm/TodoForm';
import TodoList from '../../components/TodoList/TodoList';
import TodoFilters from '../../components/TodoFilters/TodoFilters';
import Footer from '../../components/Footer/Footer';
import styles from './HomePage.module.css';

function HomePage() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all');

  const addTodo = useCallback((text) => {
    if (text.trim() === '') return;
    const newTodo = {
      id: uuidv4(),
      text,
      completed: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }, [setTodos]);

  const deleteTodo = useCallback((id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }, [setTodos]);

  const toggleTodo = useCallback((id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);

  const clearCompleted = useCallback(() => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  }, [setTodos]);

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.mainContent}>
        <TodoForm addTodo={addTodo} />
        <div className={styles.listContainer}>
          <TodoList
            todos={todos}
            filter={filter}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
          <TodoFilters
            currentFilter={filter}
            setFilter={setFilter}
            clearCompleted={clearCompleted}
            activeTodosCount={todos.filter(todo => !todo.completed).length}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
