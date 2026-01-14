import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  loading = true;
  error = '';

  constructor(private todoService: TodoService) {}

  // ngOnInit runs when component loads - fetch todos from backend
  ngOnInit(): void {
    this.loadTodos();
  }

  // Fetch all todos from backend API
  loadTodos(): void {
    this.loading = true;
    this.todoService.getAllTodos().subscribe({
      next: (data) => {
        this.todos = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load todos. Make sure backend is running!';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  // Toggle todo completed status
  toggleComplete(todo: Todo): void {
    const updatedTodo = { ...todo, completed: !todo.completed };
    this.todoService.updateTodo(todo.id!, updatedTodo).subscribe({
      next: (result) => {
        // Update local array with new data
        const index = this.todos.findIndex(t => t.id === todo.id);
        if (index !== -1) {
          this.todos[index] = result;
        }
      },
      error: (err) => console.error('Error updating todo:', err)
    });
  }

  // Delete a todo
  deleteTodo(id: number): void {
    if (confirm('Are you sure you want to delete this todo?')) {
      this.todoService.deleteTodo(id).subscribe({
        next: () => {
          // Remove from local array
          this.todos = this.todos.filter(t => t.id !== id);
        },
        error: (err) => console.error('Error deleting todo:', err)
      });
    }
  }
}
