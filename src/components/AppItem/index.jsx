import './index.css'

const AppItem = props => {
  const {appItemDetails} = props
  const {appName, imageUrl} = appItemDetails

  return (
    <li className="app-container">
      <img src={imageUrl} alt={appName} className="images" />
      <p className="app-name">{appName}</p>
    </li>
  )
}

export default AppItem
