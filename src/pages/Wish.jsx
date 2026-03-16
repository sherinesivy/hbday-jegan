import { useState } from 'react';

function Wish() {
  const [blown, setBlown] = useState(false);

  return (
    <div className="page">
      <div className="gta-badge">FINAL MISSION</div>
      <h1 className="big-title">Make A Wish</h1>

      <div className="card" style={{textAlign: 'center'}}>
        
        <div className="cake-container">
          <div className="candle-row">
            {[1,2,3,4,5].map((c) => (
              <div key={c} className="candle">
                <div className={`flame ${blown ? 'blown' : ''}`}>
                  <div className="flame-inner"></div>
                </div>
                <div className="candle-body"></div>
              </div>
            ))}
          </div>
          <div className="cake-top"></div>
          <div className="cake-middle"></div>
          <div className="cake-bottom"></div>
        </div>

        {!blown ? (
          <button className="wish-btn" onClick={() => setBlown(true)}>
            Click once you've made your wish
          </button>
        ) : (
          <p className="wish-msg">Happy birthday. Go eat some ice or something. 🧊</p>
        )}
      </div>

      
    </div>
  );
}

export default Wish;