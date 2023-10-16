import 'bootstrap/dist/css/bootstrap.css'
import Header from '../shared/header';
import ButtomBar from '../shared/bottombar';
const Home: React.FC = () => {
    return <div> Hello, Next.js with TypeScript! 
      <Header />
      <ButtomBar/>
    </div>;
  };
  
  export default Home;