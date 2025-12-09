import { createReducer, on } from '@ngrx/store';
import { TasksState, initialTasksState } from './tasks.state';
import * as TasksActions from './tasks.actions';
import * as AuthActions from '../auth/auth.actions';

export const tasksReducer = createReducer(
  initialTasksState,
  on(TasksActions.addTask, (state, { task }) => ({
    ...state,
    tasks: [...state.tasks, task]
  })),
  on(TasksActions.updateTask, (state, { task }) => ({
    ...state,
    tasks: state.tasks.map(t => t.id === task.id ? task : t)
  })),
  on(TasksActions.deleteTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.filter(t => t.id !== id)
  })),
  on(TasksActions.toggleTaskCompletion, (state, { id }) => ({
    ...state,
    tasks: state.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  })),
  on(TasksActions.clearTasks, () => initialTasksState),
  // Clear tasks when user logs out
  on(AuthActions.logout, () => initialTasksState)
);

