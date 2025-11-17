import React, { useState } from "react";
import "./App.css";

function Logowanie({ onLogin }) {
    const [pokazFormularz, setPokazFormularz] = useState(false);

    return (
        <div className="logowanie-container">
            {!pokazFormularz ? (
                <button onClick={() => setPokazFormularz(true)} className="zaloguj">
                    Zaloguj
                </button>
            ) : (
                <div className="formularz-logowania">
                    <label>Login:</label>
                    <input type="text" placeholder="Wpisz login" />
                    <label>Hasło:</label>
                    <input type="password" placeholder="Wpisz hasło" />
                    <button onClick={onLogin}>Zaloguj się</button>
                </div> 
            )}
            
        </div>
    );
}

export default Logowanie;
 