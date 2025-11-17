import React, { useState } from "react";
import "./App.css";

function Ogloszenie({ onAdd }) {
    const [nazwa, setNazwa] = useState("");
    const [rok, setRok] = useState("");
    const [cena, setCena] = useState("");
    const [img, setImg] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({ nazwa, rok, cena, img });
        setNazwa(""); setRok(""); setCena(""); setImg(""); // reset formularza
    };

    return (
        <div className="dodaj-container">
            <h2>Dodaj nowe ogłoszenie</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nazwa samochodu"
                    value={nazwa}
                    onChange={(e) => setNazwa(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Rok produkcji"
                    value={rok}
                    onChange={(e) => setRok(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Cena"
                    value={cena}
                    onChange={(e) => setCena(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Adres URL zdjęcia"
                    value={img}
                    onChange={(e) => setImg(e.target.value)}
                    required
                />
                <button type="submit">Dodaj</button>
            </form>
        </div>
    );
}

export default Ogloszenie;
 