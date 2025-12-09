import React, {useState} from 'react';

function MyComponent() {

    const [name, setName] = useState('Guest')
    const [quantity, setQuantity] = useState(1)
    const [comment, setComment] = useState('')
    const [payment, setPayment] = useState('')
    const [shipping, setShipping] = useState('')


    const handleNameChange = (e) => setName(e.target.value);

    const handleQuantityChange = (e) => setQuantity(e.target.value);

    const handleCommentChange = (e) => setComment(e.target.value);

    const handlePaymentChange = (e) => setPayment(e.target.value);

    const handleShippingChange = (e) => setShipping(e.target.value);

    return(
        <div>
            <h1>Order Food</h1>
            <input type='text' value={name} onChange={handleNameChange}/>
            <p>Name: {name}</p>

            <input type='number' value={quantity} onChange={handleQuantityChange}/>
            <p>Quantity: {quantity}</p>

            <textarea value={comment} onChange={handleCommentChange} 
                    placeholder='Enter dellivery instructions'>
            </textarea>
            <p>Comment: {comment} </p>
            <br />
            <select value={payment} onChange={handlePaymentChange}>
                <option value="">Select an option</option>
                <option value="Visa">Visa</option>
                <option value="Mastercard">Mastercard</option>
                <option value="Giftcard">Giftcard</option>
            </select>
            <p>Payment: {payment}</p>
            <br />

            <label htmlFor="">
                <input value="Pick Up" type="radio" 
                    checked={shipping === 'Pick Up'} 
                    onChange={handleShippingChange}/>
                Pick Up
            </label>
            <label htmlFor="">
                <input value="Delivery" type="radio" 
                    checked={shipping === 'Delivery'} 
                    onChange={handleShippingChange}/>
                Delivery
            </label>
            <p>Shipping: {shipping} </p>
        </div>
    )

}

export default MyComponent