import { TodoList } from "./TodoList";
import { IdGenerator } from "./IdGenerator";

jest.mock("./IdGenerator");

describe("TodoList – deleteTodo / completeTodo", () => {
  let idGen: jest.Mocked<IdGenerator>;
  let list: TodoList;

  beforeEach(() => {
    jest.clearAllMocks();
    idGen = new IdGenerator() as jest.Mocked<IdGenerator>;
    list = new TodoList(idGen);
  });

  test("4: Todo löschen – zuerst true, dann false", () => {
    idGen.next.mockReturnValueOnce(1);
    list.addTodo("Milch kaufen");

    const ersterVersuch = list.deleteTodo(1);
    const zweiterVersuch = list.deleteTodo(1);

    expect(ersterVersuch).toBe(true);
    expect(zweiterVersuch).toBe(false);
  });

  test("5: Todo erledigen / nicht vorhandene Id", () => {
    idGen.next.mockReturnValueOnce(1);
    list.addTodo("Hausaufgaben machen");

    const open = list.getOpenCount();
    const todo = list.completeTodo(1);

    expect(todo.completed).toBe(true);
    expect(list.getOpenCount()).toBe(open - 1);

    expect(() => list.completeTodo(99)).toThrow("not found");
  });

  test("6: Ungültige Ids (Grenzwerte)", () => {
    expect(() => list.deleteTodo(0)).toThrow("Invalid id");
    expect(() => list.deleteTodo(-1)).toThrow("Invalid id");
    expect(() => list.deleteTodo(1.5)).toThrow("Invalid id");

    expect(() => list.deleteTodo(1)).not.toThrow();
  });
});
