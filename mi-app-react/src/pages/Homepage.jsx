
import React from 'react';
import Button from '../button';
import Targeta from '../Targeta';

function HomePage() {
  return (
    <div style={{ padding: '50px', fontFamily: 'Arial, sans-serif' }}>
      <h1>¡Bienvenido a mi Página Principal!</h1>
      <p>Esta es la vista principal que integra mis componentes.</p>
      
      <hr style={{ margin: '30px 0' }} />

      <h3>1. Probando el botón:</h3>
      <Button />

      <hr style={{ margin: '30px 0' }} />

      <h3>2. Probando las tarjetas informativas:</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Targeta 
          titulo="Componente A" 
          descripcion="Apasionado por crear interfaces web."
        />
        
      </div>
    </div>
  );
}

export default HomePage;