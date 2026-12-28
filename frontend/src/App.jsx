
import Home from "./pages/Home"
import Addworker from "./pages/Addworker"
import Workerinfo from "./pages/Workerinfo"
import { BrowserRouter , Route , Routes} from "react-router-dom"

function App() {
  

  return (
    <>
  <BrowserRouter>
  
  <Routes>

    
     <Route path="/" element={ <Home/>}/>
     <Route path="/addworker" element={<Addworker/>}/>
     <Route path="/workerinfo" element={<Workerinfo/>}/>
  </Routes>
  
  
  </BrowserRouter>
    </>
  )
}

export default App
