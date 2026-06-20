import logo from './assets/img/logo.svg';
import './App.css';

function App() {
    return (
        <div className="main">
            <nav>
                <span><img width="100" src={logo}></img></span>
                <div>
                    <button className="btn">ह English</button>
                    <button className="btn btn-red-sn">Sign In</button>
                </div>
            </nav>
            <div className="box">
            </div>
            <div className="hero">
                <span>Unlimited movies, TV shows and more</span>
                <span>Starts at ₹149. Cancel at any time.</span>
                <span>Ready to watch? Enter your email to create or restart your membership.</span>
                <div>
                    <input type="text" placeholder="   Email address"></input>
                    <button className="btn btn-red">Get Started</button>
                </div>

            </div>
            <div className="separation"></div>
            <div className="cover"></div>
        </div>
    );
}

export default App;
