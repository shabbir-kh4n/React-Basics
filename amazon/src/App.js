import './App.css';
import Header from './Header.js';
import s1 from './assets/s1.jpg'
import s2 from './assets/s2.jpg'
import o1 from './assets/o1.jpg'
import o2 from './assets/o2.jpg'
import o3 from './assets/o3.jpg'
import o4 from './assets/o4.jpg'

function App() {
  return (
    <div className="App">
      <Header />
      <div className='img-container'>
        <img src={s1}></img>
        <img src={s2}></img>
        <img src={s1}></img>
        <img src={s2}></img>
        <img src={s1}></img>
        <img src={s2}></img>
        <img src={s1}></img>
        <img src={s2}></img>
      </div>

      <div className='card-Container'>
        <div className='card'>
          <h1>Appliances for Home</h1>
          <div className='object'>
            <img src={o1}></img>
            <p>Refrigerator</p>
          </div>
          <div className='object'>
            <img src={o2}></img>
            <p>Air conditioner</p>
          </div>
          <div className='object'>
            <img src={o3}></img>
            <p>Micro Wave</p>
          </div>
          <div className='object'>
            <img src={o4}></img>
            <p>Washing Machine</p>
          </div>
        </div>

        <div className='card'>
          <h1>Appliances for Home</h1>
          <div className='object'>
            <img src={o1}></img>
            <p>Refrigerator</p>
          </div>
          <div className='object'>
            <img src={o2}></img>
            <p>Air conditioner</p>
          </div>
          <div className='object'>
            <img src={o3}></img>
            <p>Micro Wave</p>
          </div>
          <div className='object'>
            <img src={o4}></img>
            <p>Washing Machine</p>
          </div>
        </div>

        <div className='card'>
          <h1>Appliances for Home</h1>
          <div className='object'>
            <img src={o1}></img>
            <p>Refrigerator</p>
          </div>
          <div className='object'>
            <img src={o2}></img>
            <p>Air conditioner</p>
          </div>
          <div className='object'>
            <img src={o3}></img>
            <p>Micro Wave</p>
          </div>
          <div className='object'>
            <img src={o4}></img>
            <p>Washing Machine</p>
          </div>
        </div>



        <div className='card'>
          <h1>Appliances for Home</h1>
          <div className='object'>
            <img src={o1}></img>
            <p>Refrigerator</p>
          </div>
          <div className='object'>
            <img src={o2}></img>
            <p>Air conditioner</p>
          </div>
          <div className='object'>
            <img src={o3}></img>
            <p>Micro Wave</p>
          </div>
          <div className='object'>
            <img src={o4}></img>
            <p>Washing Machine</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
