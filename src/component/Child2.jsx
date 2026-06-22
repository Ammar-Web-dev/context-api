import Child3 from "./Child3"
function Child2({websiteName , Contactno}){
    return(
        <div>
            <h1>Child 2</h1>
            <h2>{websiteName}</h2>
            <Child3 Contactno={Contactno}  />
        </div>
    )
}
export default Child2;