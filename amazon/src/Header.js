import loogo from './assets/loogo.png';
function Header() {
    return (
        <div className="header">
            <div className="left">
                <div className="logo"><img src={loogo}></img></div>
                <div className='location'>
                    <p className='adress'>Banglore 560032</p>
                    <p className='tag'>Updated</p>
                </div>
            </div>
            <div className="fill">
                <input type='text'></input>
            </div>
            <div className="right">

            </div>
        </div>
    );
}

export default Header;