function TarjetaPerfil({ 
  nombre = "Mcloving", 
  rol = "Desarrollador", 
  descripcion = "Apasionado por crear interfaces web. ",
  activo = true,
  avatarUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbnYcalND3Na9KBGgaJ52VdizGMODmNZVh9y0TwheEUshLsPaiZLCWegs&s=10",
  onContactar
}) {
  return (
    <div style={{ 
      border: '1px solid #e0e0e0', 
      padding: '20px', 
      borderRadius: '12px', 
      maxWidth: '260px',
      textAlign: 'center',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      fontFamily: 'sans-serif'
    }}>
      <img 
        src={avatarUrl} 
        alt={`Foto de ${nombre}`} 
        style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover' }} 
      />
      
      <h3 style={{ margin: '10px 0 4px' }}>{nombre}</h3>
      <p style={{ color: '#666', fontSize: '14px', margin: '0 0 8px' }}>{rol}</p>
      
      {/* Etiqueta de estado */}
      <span style={{
        display: 'inline-block',
        padding: '2px 8px',
        fontSize: '12px',
        borderRadius: '12px',
        backgroundColor: activo ? '#e6f4ea' : '#fce8e6',
        color: activo ? '#1e8e3e' : '#d93025',
        marginBottom: '12px'
      }}>
        {activo ? '● Disponible' : '● Ocupado'}
      </span>

      {/* Descripción */}
      <p style={{ fontSize: '13px', color: '#444', marginBottom: '16px' }}>
        {descripcion}
      </p>

      {/* Botón de acción */}
      <button 
        onClick={onContactar}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '6px',
          cursor: 'pointer',
          width: '100%'
        }}
      >
        Contactar
      </button>
    </div>
  );
}

export default TarjetaPerfil;