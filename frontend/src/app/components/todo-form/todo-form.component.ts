import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.css'
})
export class TodoFormComponent implements OnInit {
  // Form data
  todo: Todo = {
    title: '',
    description: '',
    completed: false
  };
  
  isEditMode = false;  // Are we editing or creating?
  todoId: number | null = null;
  loading = false;
  error = '';

  constructor(
    private todoService: TodoService,
    private router: Router,
    private route: ActivatedRoute  // To get URL parameters
  ) {}

  ngOnInit(): void {
    // Check if we have an ID in the URL (edit mode)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.todoId = +id;  // Convert string to number
      this.loadTodo();
    }
  }

  // Load existing todo for editing
  loadTodo(): void {
    if (this.todoId) {
      this.loading = true;
      this.todoService.getTodoById(this.todoId).subscribe({
        next: (data) => {
          this.todo = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load todo';
          this.loading = false;
          console.error('Error:', err);
        }
      });
    }
  }

  // Handle form submission
  onSubmit(): void {
    if (!this.todo.title.trim()) {
      this.error = 'Title is required';
      return;
    }

    this.loading = true;
    
    if (this.isEditMode && this.todoId) {
      // UPDATE existing todo
      this.todoService.updateTodo(this.todoId, this.todo).subscribe({
        next: () => {
          this.router.navigate(['/']);  // Go back to list
        },
        error: (err) => {
          this.error = 'Failed to update todo';
          this.loading = false;
          console.error('Error:', err);
        }
      });
    } else {
      // CREATE new todo
      this.todoService.createTodo(this.todo).subscribe({
        next: () => {
          this.router.navigate(['/']);  // Go back to list
        },
        error: (err) => {
          this.error = 'Failed to create todo';
          this.loading = false;
          console.error('Error:', err);
        }
      });
    }
  }
}
