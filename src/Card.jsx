import KittyPic from './assets/cat.png'
import Button from './Button';


function Card() {
    return (
        <div className="card">
            <img src={KittyPic} alt="A kitty photo" className='card-img'/>
            <h2 className='card-title'>Mariel Palacio</h2>
            <p className='card-text'>Im learning React from a youtube course video</p>
            <Button/>
        </div>
    );
}

export default Card;

