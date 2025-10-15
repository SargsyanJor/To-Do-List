
import "./Todos.css"

export const Todos = ({ todo, handleRemove, handleChangeIsDone }) => {
    return (
        <li >
            <div >
                <input
                    className="todoCheck"
                    type={'checkbox'}
                    checked={todo.isDone}
                    onChange={() => handleChangeIsDone(todo.id)}
                />
                <span className="todoValueText">{todo.title}</span>
            </div>
            <button className="inputValueBtn" onClick={() => handleRemove(todo.id)}>X</button>
        </li>
    )
}
