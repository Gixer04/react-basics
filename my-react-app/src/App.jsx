import Main from "./components/Main";
import Skills from "./components/Skills";

function App() {
   const username = "hello"

  return (
    <>
      <h1>hello</h1>

      <p>{username}</p>

      <Main username={username} age = {21}/>
      <Skills/>
    </>
   
  )
}

export default App
