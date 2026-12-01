import { ToDo } from "@/app/models/todo.model";

export default function ToDoList() {
  const todos: ToDo[] = [{ id: 1, title:'first to do', isDeleted: false }];

  return (
    <>
      {todos?.length > 0 ? (
        <ul>
          {todos?.map((item) => (
            <li key={item.id}>
              {item.title}
            </li>
          ))}
        </ul>
      ) : (
          <div>
            No todos added
          </div>
      ) }
    </>
  )
}
