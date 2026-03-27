import { Component, inject } from '@angular/core';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

type BoardColumnId = 'todo' | 'doing' | 'done';

interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  assignee: string;
}

interface BoardColumn {
  id: BoardColumnId;
  title: string;
  tasks: Task[];
}

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [DragDropModule, ReactiveFormsModule],
  templateUrl: './kanban-board.html',
  styleUrl: './kanban-board.scss',
})
export class KanbanBoard {
  private fb = inject(FormBuilder);

  nextTaskId = 5;

  readonly taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    priority: ['Medium' as Task['priority'], Validators.required],
    assignee: ['', [Validators.required, Validators.minLength(2)]],
  });

  columns: BoardColumn[] = [
    {
      id: 'todo',
      title: 'Todo',
      tasks: [
        {
          id: 1,
          title: 'Prepare Angular notes',
          description: 'Revise lifecycle hooks, RxJS basics, and routing.',
          priority: 'High',
          assignee: 'Manikandaraja',
        },
        {
          id: 2,
          title: 'Update portfolio page',
          description: 'Refine project cards and make the layout more polished.',
          priority: 'Medium',
          assignee: 'Manikandaraja',
        },
      ],
    },
    {
      id: 'doing',
      title: 'Doing',
      tasks: [
        {
          id: 3,
          title: 'Build Text Improver',
          description: 'Complete the UI and output section for text transformation.',
          priority: 'High',
          assignee: 'Manikandaraja',
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      tasks: [
        {
          id: 4,
          title: 'Create Interview Answer Generator',
          description: 'Built the question input and generated answer flow.',
          priority: 'Low',
          assignee: 'Manikandaraja',
        },
      ],
    },
  ];

  get connectedDropLists(): string[] {
    return this.columns.map((column) => column.id);
  }

  get totalTasks(): number {
    return this.columns.reduce((total, column) => total + column.tasks.length, 0);
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      return;
    }

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );
  }

  addTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const raw = this.taskForm.getRawValue();

    const newTask: Task = {
      id: this.nextTaskId++,
      title: raw.title?.trim() || '',
      description: raw.description?.trim() || '',
      priority: (raw.priority as Task['priority']) || 'Medium',
      assignee: raw.assignee?.trim() || '',
    };

    const todoColumn = this.columns.find((column) => column.id === 'todo');
    if (todoColumn) {
      todoColumn.tasks.unshift(newTask);
    }

    this.taskForm.reset({
      title: '',
      description: '',
      priority: 'Medium',
      assignee: '',
    });
  }

  removeTask(columnId: BoardColumnId, taskId: number): void {
    const column = this.columns.find((item) => item.id === columnId);
    if (!column) return;

    column.tasks = column.tasks.filter((task) => task.id !== taskId);
  }

  getPriorityClass(priority: Task['priority']): string {
    return priority.toLowerCase();
  }

  trackByColumn(_: number, column: BoardColumn): string {
    return column.id;
  }

  trackByTask(_: number, task: Task): number {
    return task.id;
  }
}