import { IdGenerator } from "./IdGenerator";
import type { Todo } from "./Todo";

export const MAX_TITLE_LENGTH = 100;

export class TodoList {
  private todos: Todo[] = [];

  constructor(private readonly idGenerator: IdGenerator = new IdGenerator()) {}

  /** Adds a new todo and returns it. Throws if the title is empty or too long. */
  addTodo(title: string): Todo {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      throw new Error("Title must not be empty");
    }
    if (trimmed.length > MAX_TITLE_LENGTH) {
      throw new Error(`Title must be at most ${MAX_TITLE_LENGTH} characters`);
    }

    const todo: Todo = { id: this.idGenerator.next(), title: trimmed, completed: false };
    this.todos.push(todo);
    return todo;
  }

  /** Deletes a todo. Returns true if it was found, false otherwise. Throws if the id is invalid. */
  deleteTodo(id: number): boolean {
    this.validateId(id);
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return false;
    }
    this.todos.splice(index, 1);
    return true;
  }

  /** Marks a todo as completed and returns it. Throws if the id does not exist. */
  completeTodo(id: number): Todo {
    this.validateId(id);
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      throw new Error(`Todo with id ${id} not found`);
    }
    todo.completed = true;
    return todo;
  }

  /** Returns a copy of all todos. */
  getTodos(): Todo[] {
    return this.todos.map((t) => ({ ...t }));
  }

  /** Returns how many todos are not completed yet. */
  getOpenCount(): number {
    return this.todos.filter((t) => !t.completed).length;
  }

  /** Ids start at 1, so 0, negative numbers and decimals are invalid. */
  private validateId(id: number): void {
    if (!Number.isInteger(id) || id < 1) {
      throw new Error(`Invalid id: ${id}`);
    }
  }
}
