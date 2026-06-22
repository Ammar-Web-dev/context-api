import Child2 from "./Child2";
function Child1({websiteName , Contactno}) {
  return (
    <div>
      <h1>Child 1</h1>
      <Child2 websiteName={websiteName} Contactno={Contactno} />
    </div>
  );
}
export default Child1;
