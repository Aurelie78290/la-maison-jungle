import { useState } from "react";
import './Footer.css'

function Footer () {
    const [inputValue, setInputValue] = useState('')

    function handleInput(e) {
        setInputValue(e.target.value)
    }

    function handleBur () {
        if (!inputValue.includes('@')) {
            alert("Attention, il n'y a pas d'@, ceci n'est pas une adresse mail valide 😕")
        }
    }

    return (
        <footer className="lmj-footer">
            <div className="lmj-footer-elem">
                Pour les passionné.e.s de palntes 🪴🌱🌵
            </div>
            <div className="lmj-footer-elem">
                Laissez-nous votre mail : 
            </div>
            <input
                placeholder="Entrez votre mail"
                onChange={handleInput}
                value={inputValue}
                onBlur={handleBur}
            />
        </footer>
    )
}

export default Footer