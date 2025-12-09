import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import Swal from 'sweetalert2';
import { Task } from '../../models/task.model';
import * as TasksActions from '../../store/tasks/tasks.actions';
import * as AuthActions from '../../store/auth/auth.actions';
import { selectAllTasks, selectPendingTasks, selectCompletedTasks } from '../../store/tasks/tasks.selectors';
import { selectUserEmail } from '../../store/auth/auth.selectors';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent implements OnInit {
  tasks$: Observable<Task[]>;
  pendingTasks$: Observable<Task[]>;
  completedTasks$: Observable<Task[]>;
  userEmail$: Observable<string | null>;

  taskForm: FormGroup;
  isEditing = false;
  editingTaskId: string | null = null;
  showForm = false;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router
  ) {
    this.tasks$ = this.store.select(selectAllTasks);
    this.pendingTasks$ = this.store.select(selectPendingTasks);
    this.completedTasks$ = this.store.select(selectCompletedTasks);
    this.userEmail$ = this.store.select(selectUserEmail);

    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(5)]],
      priority: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    this.taskForm.patchValue({ dueDate: today });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.isEditing = false;
    this.editingTaskId = null;
    this.taskForm.reset({
      title: '',
      description: '',
      priority: 3,
      dueDate: new Date().toISOString().split('T')[0]
    });
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;

      if (this.isEditing && this.editingTaskId) {
        // Update existing task
        const updatedTask: Task = {
          id: this.editingTaskId,
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: formValue.dueDate,
          completed: false
        };
        this.store.dispatch(TasksActions.updateTask({ task: updatedTask }));

        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Task Updated!',
          text: 'Your task has been updated successfully',
          showConfirmButton: false,
          timer: 2500,
          timerProgressBar: true
        });
      } else {
        // Create new task
        const newTask: Task = {
          id: this.generateId(),
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: formValue.dueDate,
          completed: false
        };
        this.store.dispatch(TasksActions.addTask({ task: newTask }));

        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Task Created!',
          text: 'Your new task has been added',
          showConfirmButton: false,
          timer: 2500,
          timerProgressBar: true
        });
      }

      this.resetForm();
      this.showForm = false;
    } else {
      this.taskForm.markAllAsTouched();
    }
  }

  editTask(task: Task): void {
    this.isEditing = true;
    this.editingTaskId = task.id;
    this.showForm = true;
    this.taskForm.patchValue({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate
    });
  }

  deleteTask(id: string): void {
    Swal.fire({
      title: 'Delete Task?',
      text: "This action cannot be undone!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'rounded-lg px-6 py-2.5',
        cancelButton: 'rounded-lg px-6 py-2.5'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.store.dispatch(TasksActions.deleteTask({ id }));
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Deleted!',
          text: 'Task has been removed',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true
        });
      }
    });
  }

  toggleCompletion(id: string): void {
    this.store.dispatch(TasksActions.toggleTaskCompletion({ id }));
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'info',
      title: 'Status Updated',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true
    });
  }

  logout(): void {
    Swal.fire({
      title: 'Logout Confirmation',
      text: "All your tasks will be cleared. Are you sure?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#6366f1',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Stay',
      reverseButtons: true,
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'rounded-lg px-6 py-2.5',
        cancelButton: 'rounded-lg px-6 py-2.5'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.store.dispatch(AuthActions.logout());
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Logged Out',
          text: 'See you soon!',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true
        });
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 500);
      }
    });
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }

  getPriorityColor(priority: number): string {
    switch (priority) {
      case 1: return 'bg-gray-100 text-gray-800';
      case 2: return 'bg-blue-100 text-blue-800';
      case 3: return 'bg-yellow-100 text-yellow-800';
      case 4: return 'bg-orange-100 text-orange-800';
      case 5: return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getPriorityLabel(priority: number): string {
    switch (priority) {
      case 1: return 'Very Low';
      case 2: return 'Low';
      case 3: return 'Medium';
      case 4: return 'High';
      case 5: return 'Very High';
      default: return 'Medium';
    }
  }

  get title() { return this.taskForm.get('title'); }
  get description() { return this.taskForm.get('description'); }
  get priority() { return this.taskForm.get('priority'); }
  get dueDate() { return this.taskForm.get('dueDate'); }
}

