import React, {useState} from 'react';
import Create from './Create';


const Home = () =>{
     const [todos, setTodos] = useState([]);
     
    return(
        <div className='Home'>
            <h2>To-Do List</h2>
            <Create/>
             {
                todos.length === 0 ? 
                <h2> No Data </h2> :
                todos.map((todo,idx) =>
                    <h2 key={idx}> {todo} </h2>
                )
            }
        </div>
    )
}

export default Home;