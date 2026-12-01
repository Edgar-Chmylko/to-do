import styles from "@/app/components/ui/to-do-wrapper/to-do-wrapper.module.css"
import ToDoList from "../to-do-list/to-do-list";


export default function ToDoWrapper() {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div>
          <h1>To-Do</h1>
          <div>
            <input type="text" placeholder="Add a task" />
            <div>
              <button type="submit">Add</button>
            </div>
          </div>
          <ToDoList />
        </div>
      </div>
    </div>
  );
}
