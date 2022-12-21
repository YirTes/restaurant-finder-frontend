function MenuDisplay(props){
    return (
        <>
        <h2>{props.menuItem.name}</h2>
        <p>{props.menuItem.price}</p>
        </>
    )
}
export default MenuDisplay;