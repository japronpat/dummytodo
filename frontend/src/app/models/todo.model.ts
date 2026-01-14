// This interface defines the shape of a Todo object
// It matches the data structure from our backend API
export interface Todo {
  id?: number;           // Optional because new todos don't have an ID yet
  title: string;
  description?: string;  // Optional field
  completed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
