import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: string;
  createdAt: number;
}

export const CATEGORIES = ['Personal', 'Trabajo', 'Compras', 'Salud', 'Otro'];

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'tasks';
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
    const tasks = await this.storage.get(this.STORAGE_KEY);
    this.tasksSubject.next(tasks || []);
  }

  async addTask(title: string, category: string): Promise<void> {
    const task: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      category,
      createdAt: Date.now()
    };
    const current = this.tasksSubject.getValue();
    const updated = [task, ...current];
    await this.storage.set(this.STORAGE_KEY, updated);
    this.tasksSubject.next(updated);
  }

  async toggleTask(id: string): Promise<void> {
    const updated = this.tasksSubject.getValue().map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    await this.storage.set(this.STORAGE_KEY, updated);
    this.tasksSubject.next(updated);
  }

  async deleteTask(id: string): Promise<void> {
    const updated = this.tasksSubject.getValue().filter(t => t.id !== id);
    await this.storage.set(this.STORAGE_KEY, updated);
    this.tasksSubject.next(updated);
  }

  getTasksByCategory(category: string): Task[] {
    const all = this.tasksSubject.getValue();
    return category === 'Todas' ? all : all.filter(t => t.category === category);
  }
}
