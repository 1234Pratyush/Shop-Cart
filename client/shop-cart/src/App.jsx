import './App.css'
import LandingPage from './Pages/LandingPage'
import Header from './Components/Header';
import Main from './Components/Main';
import LatestProducts from './Components/LatestProducts';
import BestsellingProducts from './Components/BestsellingProducts';
import Specifications from './Components/Specifications';
import Newsletter from './Components/Newsletter';


function App() {


return (
  <div className="">
    <Header />
    <Main/>
    <LatestProducts/>
    <BestsellingProducts/>
    <Specifications/>
    <Newsletter/>
    
  </div>
);
}

export default App
