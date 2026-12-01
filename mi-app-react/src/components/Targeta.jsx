function TarjetaPerfil({ nombre, rol, avatarUrl }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', maxWidth: '250px' }}>
      <img 
        src={avatarUrl} 
        alt={`Foto de ${nombre}`} 
        style={{ width: '60px', height: '60px', borderRadius: '50%' }} 
      />
      <h3>{nombre}</h3>
      <p style={{ color: '#555' }}>{rol}</p>
    </div>
  );
}

export default TarjetaPerfil;
