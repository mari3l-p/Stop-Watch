import React, {useState} from 'react'


function ColorPicker() {

    const [color, setColor] = useState('#ffffff');

    const handleColorChange = (e) => setColor(e.target.value)


    return(
        <div className='color-picker-container'>
            <h1>Color Picker</h1>
            <div className='color-display' style={{backgroundColor: color}}>
                <p>Selected Color {color} </p>
            </div>
            <label htmlFor="">Select a color:</label>
            <input value={color} type="color" onChange={handleColorChange}/>
        </div>
    )

}

export default ColorPicker