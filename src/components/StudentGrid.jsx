




import './StudentGrid.css'

function StudentGrid(props) {

    function onLine () {
        props.setOnlineNow(prev => (
        prev + 1
        ))
    }
    function offLine () {
        props.setOnlineNow(prev => prev - 1)
         props.isOnline = true
    }


  return (
    
        <div className="card-student">
            <div className="student-header">{props.name}  <button onClick={() => props.isOnline? onLine() : offLine() } className={props.isOnline ? 'online' : 'offline'}>{props.isOnline ? 'ONLINE' : 'OFFLINE'}</button></div>
            <div className="student-details"><p>Age: {props.age}</p> <p>Grade: {props.grade} <span className={props.grade > 70 ?'pass':'fail'}>{props.grade > 70 ?'PASS':'FAIL'} </span></p> <p className='Honor'>{props.grade > 90? '★ Honor Roll': ''}</p> </div>
            <div className="subject-list"><p className='Subjects-word'>Subjects:</p>
                {props.subjects.map (ele => (<span className='subject-span'>{ele}</span>))}
            </div>
        </div>
    
    
  )
}

export default StudentGrid
