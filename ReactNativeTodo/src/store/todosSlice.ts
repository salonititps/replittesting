import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, TaskStatus, FilterType } from '../types';
import { TodoBridge } from '../bridge/TodoBridge';

const STORAGE_KEY = '@TodoApp:todos';

const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

interface TodosState {
  todos: Todo[];
  filter: FilterType;
  loading: boolean;
  error: string | null;
}

const initialState: TodosState = {
  todos: [],
  filter: 'all',
  loading: false,
  error: null,
};

// ─── Async Thunks ───────────────────────────────────────────────────────────

/**
 * loadTodos: Tries native bridge first, then AsyncStorage.
 */
export const loadTodos = createAsyncThunk<Todo[]>(
  'todos/load',
  async (_, { rejectWithValue }) => {
    try {
      await TodoBridge.initialize();

      const bridgeTodos = await TodoBridge.getTodos();
      if (bridgeTodos !== null) {
        return bridgeTodos;
      }

      const json = await AsyncStorage.getItem(STORAGE_KEY);
      return json ? (JSON.parse(json) as Todo[]) : [];
    } catch (e) {
      return rejectWithValue('Failed to load todos');
    }
  }
);

/**
 * persistTodos: Saves the current todos array to AsyncStorage and syncs bridge.
 */
export const persistTodos = createAsyncThunk<void, Todo[]>(
  'todos/persist',
  async (todos, { rejectWithValue }) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
      await TodoBridge.syncTodos(todos);
    } catch (e) {
      return rejectWithValue('Failed to persist todos');
    }
  }
);

/**
 * addTodo: Creates a new todo and persists.
 */
export const addTodo = createAsyncThunk<Todo, string>(
  'todos/add',
  async (title, { getState, dispatch, rejectWithValue }) => {
    if (!title.trim()) {
      return rejectWithValue('Title cannot be empty');
    }
    const newTodo: Todo = {
      id: generateId(),
      title: title.trim(),
      status: 'pending',
      createdAt: Date.now(),
    };
    const state = (getState() as { todos: TodosState }).todos;
    const updated = [newTodo, ...state.todos];
    dispatch(persistTodos(updated));
    return newTodo;
  }
);

/**
 * updateTodoTitle: Updates the title of an existing todo and persists.
 */
export const updateTodoTitle = createAsyncThunk<
  { id: string; title: string },
  { id: string; title: string }
>('todos/updateTitle', async ({ id, title }, { getState, dispatch }) => {
  const state = (getState() as { todos: TodosState }).todos;
  const updated = state.todos.map((t) =>
    t.id === id ? { ...t, title: title.trim() } : t
  );
  dispatch(persistTodos(updated));
  return { id, title: title.trim() };
});

/**
 * cycleTodoStatus: Cycles pending → in-progress → done → pending and persists.
 */
export const cycleTodoStatus = createAsyncThunk<{ id: string; status: TaskStatus }, string>(
  'todos/cycleStatus',
  async (id, { getState, dispatch }) => {
    const state = (getState() as { todos: TodosState }).todos;
    const todo = state.todos.find((t) => t.id === id);
    if (!todo) throw new Error('Todo not found');

    const nextStatus: Record<TaskStatus, TaskStatus> = {
      pending: 'in-progress',
      'in-progress': 'done',
      done: 'pending',
    };
    const newStatus = nextStatus[todo.status];
    const updated = state.todos.map((t) =>
      t.id === id ? { ...t, status: newStatus } : t
    );
    dispatch(persistTodos(updated));
    return { id, status: newStatus };
  }
);

/**
 * deleteTodo: Removes a todo by id and persists.
 */
export const deleteTodo = createAsyncThunk<string, string>(
  'todos/delete',
  async (id, { getState, dispatch }) => {
    const state = (getState() as { todos: TodosState }).todos;
    const updated = state.todos.filter((t) => t.id !== id);
    dispatch(persistTodos(updated));
    return id;
  }
);

// ─── Slice ──────────────────────────────────────────────────────────────────

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<FilterType>) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(loadTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.unshift(action.payload);
      })
      .addCase(updateTodoTitle.fulfilled, (state, action) => {
        const { id, title } = action.payload;
        const todo = state.todos.find((t) => t.id === id);
        if (todo) todo.title = title;
      })
      .addCase(cycleTodoStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        const todo = state.todos.find((t) => t.id === id);
        if (todo) todo.status = status;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((t) => t.id !== action.payload);
        if (state.todos.length === 0) {
        }
      });
  },
});

export const { setFilter } = todosSlice.actions;

// ─── Selectors ──────────────────────────────────────────────────────────────

export const selectAllTodos = (state: { todos: TodosState }) => state.todos.todos;
export const selectFilter = (state: { todos: TodosState }) => state.todos.filter;
export const selectFilteredTodos = (state: { todos: TodosState }) => {
  const { todos, filter } = state.todos;
  if (filter === 'all') return todos;
  return todos.filter((t) => t.status === filter);
};
export const selectLoading = (state: { todos: TodosState }) => state.todos.loading;

export default todosSlice.reducer;
