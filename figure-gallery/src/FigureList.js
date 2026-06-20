import { useState } from "react";
import BasicFigure from "./BasicFigure";

function FigureList() {

    const [figures,setFigures] = useState([{imageUrl: 'https://picsum.photos/400', caption: 'Random Image 1' }]);

    let addFigure = () => {
        let newFigure = {
            imageUrl: `https://picsum.photos/400?random=${figures.length + 1}`,
            caption: `Random Image ${figures.length}`
        };

        setFigures([...figures, newFigure]);
    }

    let removeFigure = () =>{
        let updateFigures = figures.slice(0,-1);
        setFigures(updateFigures);
    }

    return (
        <div className="figure-list-container">
            <div className="button-box">
                <button className="action-button" onClick={addFigure}>Add Image</button>
                <button className="action-button" onClick={removeFigure}>Remove Image</button>
            </div>

            <div className="figure-list">
                {figures.map((figure,index)=>(
                    <BasicFigure key={index} imageUrl={figure.imageUrl} caption={figure.caption}/>
                ))}
            </div>
        </div>
    );
}

export default FigureList;