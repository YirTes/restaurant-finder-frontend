
function Modal({setRefreshBasket}){
   
const btnFunc=(e)=>{
    e.preventDefault()
    setRefreshBasket(true)
}
return(
    <>
   
     <button  onClick={btnFunc}>
            Open</button>   
            <button  onClick={()=>{       
        setRefreshBasket(false)
        }}>
            Close</button>   
            
    </>
);
}
export default Modal;