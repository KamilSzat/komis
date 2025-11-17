import React, { useState } from 'react';
import './App.css';
import Logowanie from './logowanie';
import Ogloszenie from './ogloszenie';

function App() {
  const [zaloguj, setZaloguj] = useState(false);
  const [dodawanie, setDodawanie] = useState(false);
  const [ogloszenie, setOgloszenie] = useState([
    { nazwa:"BMW i7 M70 xDrive", 
      rok: "2025", 
      cena: "820 000 zł", 
      img: "https://i.bstr.es/drivingeco/2023/04/BMW-i7-M70-xDrive-Side.jpg" 
    },
    { nazwa:"Mercedes-AMG CLA 35 4MATIC Coupé", 
      rok:"2025", 
      cena:"255 680 zł", 
      img: "https://rk.mb-qr.com/media/thumbnails/cards/C118.351_Front_V1_Final_owJlbRh.png.1000x1000_q95.png" 
    },
    { nazwa:"Audi RS6 Avant GT 4,0 TFSI Quattro", 
      rok:"2025", 
      cena:"940 000 zł", 
      img: "https://img.motonews.pl/ncars-new/audi-rs6-avant-gt-2024_1.jpg" }
  ]);

  const handleLogin = () => setZaloguj(true);

  const handleAdd = (nowe) => {
    setOgloszenie([...ogloszenie, nowe]);
    setDodawanie(false);
  };
  const wyloguj = () =>{
    setZaloguj(false);
    setDodawanie(false);
  };

  return (
      <div className='container2'>
        <header className='tytyul'>Pseudomoto</header>
        {!zaloguj ? (
            <Logowanie onLogin={handleLogin} />
        ) : dodawanie ? (
            <Ogloszenie onAdd={handleAdd} />
        ) : (
            <div className='home'>
              <h2>Lista ogłoszeń</h2>
              <div className='lista'>
                {ogloszenie.map((auto, index) => (
                    <div key={index} className='card'>
                      <img src={auto.img} alt={auto.nazwa}/>
                      <h3>{auto.nazwa}</h3>
                      <p>Rok: {auto.rok}</p>
                      <p>Cena: {auto.cena}</p>
                    </div>
                ))}
              </div>
              <div className="header-top">
                  <span>Zalogowny: {zaloguj}</span>
                  <button onClick={() => setDodawanie(true)}>Dodaj ogłoszenie</button>
                  <button onClick={wyloguj}>Wyloguj</button>
            </div>
            </div>
        )}
        
      </div>
  );
}

export default App;
 