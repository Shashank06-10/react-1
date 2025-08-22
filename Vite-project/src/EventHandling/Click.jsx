//Handing Events
export default function Click(){
    function ClickHandler(){
        console.log("hello world");   
    }
    function MouseOverhandler(){
        console.log("how are you");
        
    }
    function onDoubleClickHandler(){
        console.log("FINE");
        
    }
    return (
    <div>
        <button onClick={ClickHandler}>Click me!</button>
        
        
        <button onMouseOver={MouseOverhandler}>Mouse Over</button>
        <h1 onDoubleClick={onDoubleClickHandler}>Double click me!</h1>
    </div>
    )
}