import "./Input.css"

export const Input = ({ text, handleChangeText, addTodo }) => {

    // const prevEvent = (e) => {
    //     e.preventDefault()
    //     console.log(e);

    // }
    return (
         <form  >
            <input className="todoInput" value={text} onChange={handleChangeText} />
            <button className="todoBtn" onClick={addTodo}>Add</button>
         </form> 
    )
}
