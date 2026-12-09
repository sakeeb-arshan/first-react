import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, toggleTodo, deleteTodo, clearCompleted } from "../redux/todoSlice";
import style from "./Todo.module.css";

export default function Todo() {
    const todos = useSelector((state) => state.todos.items);
    const dispatch = useDispatch();

    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all");

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return;
        dispatch(addTodo(trimmed));
        setText("");
    };

    const visibleTodos = todos.filter((t) => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
    });

    const remaining = todos.filter((t) => !t.completed).length;

    return (
        <div className={style.wrapper}>
            <div className={style.card}>
                <h1 className={style.title}>Redux To-Do List</h1>
                <p className={style.label}>{remaining} task{remaining !== 1 && "s"} left</p>

                <form className={style.form} onSubmit={handleSubmit}>
                    <input
                        className={style.input}
                        type="text"
                        placeholder="Add a new task..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button className={style.btn} type="submit">Add</button>
                </form>

                <div className={style.filters}>
                    {["all", "active", "completed"].map((f) => (
                        <button
                            key={f}
                            className={`${style.filterBtn} ${filter === f ? style.activeFilter : ""}`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {visibleTodos.length > 0 ? (
                    <ul className={style.list}>
                        {visibleTodos.map((todo) => (
                            <li key={todo.id} className={style.item}>
                                <label className={style.checkLabel}>
                                    <input
                                        type="checkbox"
                                        checked={todo.completed}
                                        onChange={() => dispatch(toggleTodo(todo.id))}
                                    />
                                    <span className={todo.completed ? style.done : ""}>
                                        {todo.text}
                                    </span>
                                </label>
                                <button
                                    className={style.deleteBtn}
                                    onClick={() => dispatch(deleteTodo(todo.id))}
                                    aria-label="Delete task"
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={style.empty}>No tasks here.</p>
                )}

                {todos.some((t) => t.completed) && (
                    <button className={style.clearBtn} onClick={() => dispatch(clearCompleted())}>
                        Clear completed
                    </button>
                )}
            </div>
        </div>
    );
}