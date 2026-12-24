import React, { useState, useEffect } from 'react';
import {getTasks, addTask, deleteTask, updateTask} from "./api/tasky-api";
import Task from './components/Task'
import './App.css'
import AddTaskForm from './components/Form'
import { v4 as uuidv4 } from 'uuid';
import { Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Collapse from '@mui/material/Collapse';

function App() {
    const [ taskState, setTaskState ] = useState({tasks: []});

  useEffect(() => {
      getTasks().then(tasks => {
        setTaskState({tasks: tasks});
      });
    }, []);	

  const [ formState, setFormState ] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "Low"
  });

    const [showSuccess, setShowSuccess] = useState(false);

    const formChangeHandler = (event) => {
    let form = {...formState};

    switch(event.target.name) {
      case "title":
          form.title = event.target.value;
          break;
      case "description":
          form.description = event.target.value;
          break;
      case "deadline":
          form.deadline = event.target.value;
          break;
      case "priority":
        form.priority = event.target.value;
           break;
      default:
          form = formState;
    }
    setFormState(form);
  }
    
  console.log(formState);
  
    const formSubmitHandler = async (event) => {
    event.preventDefault();
    const tasks = taskState.tasks?[...taskState.tasks]:[];
    const form = {...formState};
    const newTask = await addTask(form);
    tasks.push(newTask);
    setTaskState({tasks});
  }


      const doneHandler = (taskIndex) => {
      const tasks = [...taskState.tasks];
      tasks[taskIndex].done = !tasks[taskIndex].done;
      updateTask(tasks[taskIndex]);
      setTaskState({tasks});
    }

     const deleteHandler = (taskIndex) => {
    const tasks = [...taskState.tasks];
    const id=tasks[taskIndex]._id;
    tasks.splice(taskIndex, 1);
    deleteTask(id);
    setTaskState({tasks});
  }

  
  return (
   <div className="container">
    <Container component="main">
      <Typography
        component="h1"
        variant="h2"
        align="center"
        gutterBottom
        sx={{
          backgroundColor: 'gray',
          textAlign: 'center',
          color: 'white',
          padding: '20px',
          margin: '20px 0 40px 0',
          borderRadius: '4px'
        }}
      >
        Tasky
      </Typography>
    </Container>

      <Container
        maxWidth="md"
        component="main"
        sx={{
          backgroundColor: '#f5f7ff',
          padding: { xs: 2, sm: 4 },
          border: '1px solid #c5cae9',
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Collapse in={showSuccess}>
  <Alert
    severity="success"
    onClose={() => setShowSuccess(false)}
    sx={{ mb: 2 }}
  >
    Task added successfully!
  </Alert>
</Collapse>
    <Grid
      container
      spacing={5}
      sx={{
        justifyContent: "center"
      }}
    >
      {taskState.tasks.map((task,index) => (              
      <Task 
        title={task.title}
        description={task.description}
        deadline={task.deadline}
        priority={task.priority}
        key={task._id}
        done={task.done}
        markDone={() => doneHandler(index)}
        deleteTask = {() => deleteHandler(index)}

      />
  ))} 
   </Grid>
</Container>
  <Container
  component="footer"
  sx={{
    borderTop: (theme) => `1px solid ${theme.palette.divider}`,
    my: 6,
    py: 6,
  }}
>
  <Grid container sx={{
    justifyContent: "center"
  }}>
       <AddTaskForm change={formChangeHandler} submit={formSubmitHandler}/>
 </Grid>
</Container>
    </div>
  )
}

export default App
