import { useState } from 'react';
import './App.css'
import QueueForm from './Components/QueueForm';
import QueueDisplay from './Components/QueueDisplay';

function App()
{
  const [queue,setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([...queue, {...customer,id:Date.now(), status:"waiting"}]);
  } 
  const updateStatus = (id,newStaus) => {
    setQueue(queue.map(customer => 
      customer.id === id ? {...customer,status:newStaus}:customer
    ))
  }
  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id !== id))
  }

  return(
    <>
    <div className="app">
      <header>
    <h1>Queue Management Appication</h1>
    <p>Manage your customer Efficiently</p>
    </header>
    <main>
    <QueueForm onAdd={addToQueue} />
    <QueueDisplay 
    queue={queue}
    onupdateStatus={updateStatus}
    onRemove={removeFromQueue}
    />
    </main>
    </div>
    </>
  )
}
export default App;