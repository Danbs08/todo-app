import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TaskService, Task } from '../services/task.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class Tab2Page implements OnInit, OnDestroy {
  completedTasks: Task[] = [];
  private sub!: Subscription;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.sub = this.taskService.tasks$.subscribe(tasks => {
      this.completedTasks = tasks.filter(t => t.completed);
    });
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  async deleteTask(id: string) {
    await this.taskService.deleteTask(id);
  }
}
