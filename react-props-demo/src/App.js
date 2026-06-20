import Header from './Header';
import Footer from './Footer';
import './App.css';

function App() {
  let title = "Welcom to my Page";
  let tagline = "Building Great Weabpage";
  let copyright = "c 2016 All right reserved"

  return (
    <div>
      <Header title={title}/>
      <Footer tagline={tagline} copyright={copyright}/>
    </div>
  );
}

export default App;
