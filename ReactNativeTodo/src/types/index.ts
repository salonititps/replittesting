export type TaskStatus = 'pending' | 'in-progress' | 'done';

export type FilterType = 'all' | TaskStatus;

export interface Todo {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
}
