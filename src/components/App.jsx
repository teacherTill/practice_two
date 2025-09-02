import { useState } from 'react'
import '../styles/App.css'
import Header from './Header'

function App() {
  const [theme, setTheme] = useState(true)
  return (
    <div className="App">
      <Header theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
