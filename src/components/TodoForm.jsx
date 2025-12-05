import { useState } from "react";

function TodoForm({addTodo}) {
    const [inputValue, setInputValue] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim() === '') {
            return;
        }
    
        addTodo(inputValue);
        setInputValue('');
    }

    return (
        <>
            <form onSubmit={handleSubmit} style={{textAlign: 'center'}}>
                <input 
                    type="text"
                    placeholder="yeni todo ekle"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <button type="submit">Ekle</button>
            </form>
        </>
    );
}

export default TodoForm;