import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    // Read from environment variable
    const apiUrl = import.meta.env.VITE_API_URL || '';
    
    fetch(`${apiUrl}/api/message`)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => {
        console.error('Error fetching data:', err);
        setMessage('Failed to load message.');
      });
  }, [])

  return (
    <div className="App">
      <header className="App-header">
        <h1>Full-Stack Deployment Demo</h1>
        <p>Message from Backend: <strong>{message}</strong></p>
      </header>
    </div>
  )
}

export default App
