  import './App.css'

  import students from './data/studentData.js'

  console.log(students[0].subjects)

  import Header from './components/Header'
  import StatBar from './components/StatBar.jsx'
  import StudentGrid from './components/StudentGrid.jsx'

  import { useState } from 'react'

  function App() {
    const [onlineNow, setOnlineNow] = useState(0)
    return (
      <>
        <Header/>
        <div className="stat-bar">
        <StatBar
        number='6'
        label='Total Students'
        />
        <StatBar
        
        number={onlineNow}
        label='Online Now'
        />
        <StatBar
        number='2'
        label='Honor Roll'
        />
        <StatBar
        number='76%'
        label='Avg. Grade'
        />
        </div>


        <div className='main-students-cards'>
            {students.map(e => (
              <StudentGrid
              setOnlineNow={setOnlineNow}
              key={e.id}
              id={e.id}
              name={e.name}
              age={e.age}
              grade={e.grade}
              isOnline={e.isOnline}
              subjects={e.subjects}    
              
              />
            ))}
        </div>
      </>
    )
  }

  export default App

  
