import { useState } from 'react'
import './Cart.css'

function Cart ({cart, updateCart}) {
    const monsteraPrice = 8
    const [isOpen, setIsOpen] = useState(true)

    return isOpen ? (
        <div className="lmj-cart">
            <button 
            className='lmj-cart-toggle-button'
            onClick={()=> setIsOpen(false)}>
                Fermer
            </button>
            <h2>Panier</h2>
            <h3>Total : {monsteraPrice * cart}€</h3>
            <button className="lmj-cart-add-button" onClick={()=> updateCart(0)}>Vider le panier</button>
        </div>
    ) : (
        <div className='lmj-cart-closed'>
            <button 
                className='lmj-cart-toggle-button'
                onClick={()=> setIsOpen(true)}>
                Ouvrir le panier
            </button>
        </div>
    )
}

export default Cart