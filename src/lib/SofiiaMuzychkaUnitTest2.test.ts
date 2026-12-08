import { TodoList } from "@/lib/TodoList";
import { IdGenerator } from "@/lib/IdGenerator";

jest.mock("@/lib/IdGenerator");

describe("SofiiaMuzychkaUnitTest2", () => {
  let idGeneratorMock: jest.Mocked<IdGenerator>;
  let todoList: TodoList;

  beforeEach(() => {
    jest.clearAllMocks();

    idGeneratorMock = new IdGenerator() as jest.Mocked<IdGenerator>;
    idGeneratorMock.next.mockReturnValueOnce(1).mockReturnValueOnce(2);

    todoList = new TodoList(idGeneratorMock);
  });

  it("addTodo adds a todo with the id from the mock", () => {
    const title = "Milch kaufen";
    const result = todoList.addTodo(title);

    expect(result).toEqual({ id: 1, title: "Milch kaufen", completed: false });
    expect(idGeneratorMock.next).toHaveBeenCalledTimes(1);
    expect(todoList.getTodos()).toHaveLength(1);
  });

  it("addTodo throws error when no title is provided", () => {
    expect(() => todoList.addTodo("")).toThrow("Title must not be empty");
    expect(() => todoList.addTodo("   ")).toThrow("Title must not be empty");

    expect(idGeneratorMock.next).toHaveBeenCalledTimes(0);
    expect(todoList.getTodos()).toHaveLength(0);
  });

  it("addTodo allows 100 characters and rejects 101", () => {
    const title = "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean m";
    expect(title).toHaveLength(100);

    const result = todoList.addTodo(title);
    expect(result).toEqual({ id: 1, title: title, completed: false });
    expect(idGeneratorMock.next).toHaveBeenCalledTimes(1);
    expect(todoList.getTodos()).toHaveLength(1);

    const longTitle = title + "f";
    expect(longTitle).toHaveLength(101);

    expect(() => todoList.addTodo(longTitle)).toThrow("Title must be at most 100 characters");
    expect(idGeneratorMock.next).toHaveBeenCalledTimes(1);
    expect(todoList.getTodos()).toHaveLength(1);
  });
});
