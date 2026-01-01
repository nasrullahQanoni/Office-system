import Navbar from "./components/layout/nawbar"
import Sidebar from "./components/layout/sidebar"
const App = () => {
   return(
    <>
<Navbar condition={true} username="Nasrullah"/>
<Sidebar />
    </>
   )
}

export default App

