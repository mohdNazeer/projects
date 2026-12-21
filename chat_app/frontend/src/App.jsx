import {Route,Routes} from "react-router-dom"
import LoginPage from "./pages/loginPage"
import ActualPage from "./pages/ActualPage"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />}/>
      <Route path="/actualPage" element={<ActualPage />}/>
    </Routes>
  )
}

export default App