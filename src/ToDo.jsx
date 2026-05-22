import React from 'react';
import { useState, useRef } from 'react';

function ToDo (props) {
    const[text, setText] = useState('');
    const [time, setTime] = useState('');
    const [urgency, setUrgency] = useState('Do now');

    const today= new Date().toISOString().split("T")[0];
    const [addedDate] = useState(today);
    
    const [dueDate, setDueDate] = useState(today);

    

    const urgencyOptions = [
        'Do now',
        'Schedule',
        'Delegate',
        'Delete'

    ];

    const nextId = useRef(0);
    const generateId= ()=> nextId.current++;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (text.trim().length === 0) return;

        const todo = {
            id: generateId(),
            text,
            time,
            urgency,
            addedDate, //stored but not shown
            dueDate,
        };

        props.addTodo(todo);

        //clear the from now
        setText('');
        setTime(0);
        setUrgency('Do now');
        setDueDate(today);

    };

    return (
        <>
            
            <form onSubmit={handleSubmit} className="AddToDoForm">
                <input
                    name="todo"
                    id="todo"
                    type="text"
                    value={text}
                    onChange= {(e) => setText(e.target.value)}
                    placeholder="To-do item"
                />
                
                
                <input
                    name="time"
                    id="time"
                    value={time}
                    type="number"
                    onChange= {(e)=> setTime(Number(e.target.value))}
                    placeholder="hrs"
                />
                

                <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                    
                    {urgencyOptions.map((item)=> (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                
                <input
                    type="date"
                    name="dueDate"
                    value={dueDate}
                    onChange={(e)=> setDueDate(e.target.value)}
                />
                
                

                <button type="submit">Add</button>
            </form>
            
        </>
    )
};

export default ToDo;