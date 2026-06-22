import Child1 from "./Child1";
function Parent({websiteName , Contactno}) {
  return (
    <div>
      <h1>Parent</h1>
      <Child1 websiteName={websiteName} Contactno={Contactno} />
    </div>
  );
}
export default Parent;
