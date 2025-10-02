import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';


@Component({
  selector: 'todo-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="taskText" placeholder="Sisestage siin" />
    <button (click)="add()">Lisa</button>
  `
})
export class TodoInputComponent {
  taskText = '';
  static tasks: { title: string; completed: boolean }[] = [];

  add() {
    const text = this.taskText.trim();
    if (text) {
      TodoInputComponent.tasks.push({ title: text, completed: false });
      this.taskText = '';
    }
  }
}


@Component({
  selector: 'todo-list',
  standalone: true,
  imports: [NgFor, FormsModule],
  template: `
    <h3>Task List</h3>
    <ul>
      <li *ngFor="let task of filteredTasks">
        <label>
          <input type="checkbox" [(ngModel)]="task.completed" />
          <span [class.completed]="task.completed">{{ task.title }}</span>
        </label>
      </li>
    </ul>
  `,
  styles: [`
    .completed {
      text-decoration: line-through;
      color: gray;
    }
  `]
})
export class TodoListComponent {
  @Input() filter: 'all' | 'done' | 'undone' = 'all';

  get filteredTasks() {
    const tasks = TodoInputComponent.tasks;
    if (this.filter === 'done') return tasks.filter(t => t.completed);
    if (this.filter === 'undone') return tasks.filter(t => !t.completed);
    return tasks;
  }

}

@Component({
  selector: 'todo-filter',
  standalone: true,
  imports: [FormsModule],
  template: `
    <button (click)="setFilter('all')">Kõik</button>
    <button (click)="setFilter('done')">Tehtud</button>
    <button (click)="setFilter('undone')">Tegemata</button>
  `
})

export class TodoFilterComponent{
  @Output() filterChanged = new EventEmitter<'all' | 'done' | 'undone'>();

  setFilter(value: 'all' | 'done' | 'undone') {
    this.filterChanged.emit(value);
  }

}



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoInputComponent, TodoListComponent, TodoFilterComponent],
  template: `
    <todo-input></todo-input>
    <todo-filter (filterChanged)="filter = $event"></todo-filter>
    <todo-list [filter]="filter"></todo-list>
  `
})

export class AppComponent {filter: 'all' | 'done' | 'undone' = 'all';}
