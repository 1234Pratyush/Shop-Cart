import Main from '../Components/Main';
import LatestProducts from '../Components/LatestProducts';
import BestsellingProducts from '../Components/BestsellingProducts';
import Specifications from '../Components/Specifications';
import Newsletter from '../Components/Newsletter';

const LandingPage = () => {
  return (
    <>
      <Main />
      <LatestProducts />
      <BestsellingProducts />
      <Specifications />
      <Newsletter />
    </>
  );
};

export default LandingPage;
