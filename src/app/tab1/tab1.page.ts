import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TaskService, Task, CATEGORIES } from '../services/task.service';
import { FirebaseService } from '../services/firebase.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class Tab1Page implements OnInit, OnDestroy {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  categories = ['Todas', ...CATEGORIES];
  selectedCategory = 'Todas';
  newTaskTitle = '';
  newTaskCategory = CATEGORIES[0];
  showPriorityFeature = false;
  showStatistics = true;
  private sub!: Subscription;

  constructor(
    private taskService: TaskService,
    private firebaseService: FirebaseService
  ) {}

  async ngOnInit() {
    await this.firebaseService.fetchConfig();
    this.showPriorityFeature = this.firebaseService.getBoolean('show_priority_feature');
    this.showStatistics = this.firebaseService.getBoolean('show_statistics');

    this.sub = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
      this.applyFilter();
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  applyFilter() {
    this.filteredTasks = this.selectedCategory === 'Todas'
      ? this.tasks
      : this.tasks.filter(t => t.category === this.selectedCategory);
  }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.applyFilter();
  }

  async addTask() {
    const title = this.newTaskTitle.trim();
    if (!title) return;
    await this.taskService.addTask(title, this.newTaskCategory);
    this.newTaskTitle = '';
  }

  async toggleTask(id: string) {
    await this.taskService.toggleTask(id);
  }

  async deleteTask(id: string) {
    await this.taskService.deleteTask(id);
  }

  get completedCount() {
    return this.tasks.filter(t => t.completed).length;
  }

  get pendingCount() {
    return this.tasks.filter(t => !t.completed).length;
  }

  trackById(_: number, task: Task) {
    return task.id;
  }
}
