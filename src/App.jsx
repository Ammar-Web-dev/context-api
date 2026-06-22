import Header from "./component/Header.jsx"
import Parent from "./component/Parent.jsx";

function app(){
  function calc(){
    alert ("i am running")
  }
  return(
    <div>
      <Header />
      <h2>Ammar</h2>
      <button onClick={calc}>running</button>
      <h1>{Header}</h1>
      <Parent websiteName="P2PClouds" Contactno="000-000-111" />
      <Header />

    </div>
  )
}
export default app;