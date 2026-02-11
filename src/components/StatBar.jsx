import './StatBar.css'

function StatBar(props) {
  const{number,label}=props
  return (
    <div className='stat'>
      <span className='stat-number'>{number}</span>
      <span className='stat-label'>{label}</span>
    </div>
  )
}

export default StatBar
