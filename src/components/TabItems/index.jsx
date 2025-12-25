const TabItem = props => {
  const {tabItemDetails, tabClickOnItem, isActive} = props
  const {tabId, displayText} = tabItemDetails

  const onClickTab = () => {
    tabClickOnItem(tabId)
  }

  const activeClass = isActive ? 'active-tab' : ''

  return (
    <li className="tab-item">
      <button
        type="button"
        className={`btns ${activeClass}`}
        onClick={onClickTab}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
