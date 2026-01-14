import { Routes } from '@angular/router';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoFormComponent } from './components/todo-form/todo-form.component';

// Define the routes for our app
export const routes: Routes = [
  { path: '', component: TodoListComponent },           // Home page - list all todos
  { path: 'add', component: TodoFormComponent },        // Add new todo
  { path: 'edit/:id', component: TodoFormComponent },   // Edit existing todo
  { path: '**', redirectTo: '' }                        // Redirect unknown routes to home
];
