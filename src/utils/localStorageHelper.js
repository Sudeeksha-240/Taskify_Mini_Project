const STORAGE_KEY = 'tasks';

export const getTasks = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const addTask = (task) => {
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
};

export const updateTask = (updatedTask) => {
  const tasks = getTasks().map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  );
  saveTasks(tasks);
};

export const deleteTask = (id) => {
  const tasks = getTasks().filter((task) => task.id !== id);
  saveTasks(tasks);
};

export const getTaskById = (id) => {
  return getTasks().find((task) => task.id === id);
};
