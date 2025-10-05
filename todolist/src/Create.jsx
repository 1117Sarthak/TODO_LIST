import React, { useState } from 'react';

const Create = ()=>{

    const [task, setTask] = useState();
    const HandleTask = ()=>{
        axios.post('http://localhost:3001/add', {task :task})
        .then(result => console.log)
    }
   
    return(
        <div className='create_form'>
            <input type="text" name="" id="" placeholder='Enter Task' onChange={(e) => setTask(e.target.value)} />
            <button type='submit' onClick={HandleTask}> Submit</button>

           
        </div>
    )
}

export default Create