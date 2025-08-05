import React, { useEffect, useState } from 'react';
import { Menu, ChevronDown, Leaf, Recycle, AlertTriangle, Earth } from 'lucide-react';
import './PaginaEcoconciencia.css';

const PaginaEcoconciencia = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [seccionVisible, setSeccionVisible] = useState({});

  useEffect(() => {
    // Bloquear inspección F12
    const bloquearInspeccion = (e) => {
      if (e.key === 'F12' || 
          (e.ctrlKey && e.shiftKey && e.key === 'I') ||
          (e.ctrlKey && e.shiftKey && e.key === 'C') ||
          (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
        alert('Inspección bloqueada por el mejor estudiante del ITQ');
        return false;
      }
    };

    const bloquearClick = (e) => {
      if (e.button === 2) {
        e.preventDefault();
        alert('Inspección bloqueada por el mejor estudiante del ITQ');
        return false;
      }
    };

    document.addEventListener('keydown', bloquearInspeccion);
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      alert('Inspección bloqueada por el mejor estudiante del ITQ');
    });

    // Observador para animaciones de aparición
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setSeccionVisible(prev => ({
              ...prev,
              [entrada.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.2 }
    );

    const secciones = document.querySelectorAll('.seccion-contenido');
    secciones.forEach((seccion) => observer.observe(seccion));

    return () => {
      document.removeEventListener('keydown', bloquearInspeccion);
      observer.disconnect();
    };
  }, []);

  const navegarA = (seccionId) => {
    document.getElementById(seccionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start' 
    });
    setMenuAbierto(false);
  };

  return (
    <div className="pagina-ecoconciencia">
      {/* Header con menú */}
      <header className="cabecera">
        <div className="contenedor-header">
          <div className="logo-principal">
            <Leaf className="icono-logo" />
            <span>ECOCONCIENCIA ITQ</span>
          </div>
          
          <nav className="navegacion">
            <button 
              className="boton-menu"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              <Menu size={24} />
              <ChevronDown size={16} className={`icono-flecha ${menuAbierto ? 'rotado' : ''}`} />
            </button>
            
            {menuAbierto && (
              <div className="menu-desplegable">
                <button onClick={() => navegarA('inicio')} className="elemento-menu">
                  <Leaf size={16} />
                  Inicio
                </button>
                <button onClick={() => navegarA('primer-video')} className="elemento-menu">
                  <div className="icono-video"></div>
                  Video
                </button>
                <button onClick={() => navegarA('impacto-ambiental')} className="elemento-menu">
                  <Earth size={16} />
                  Impacto
                </button>
                <button onClick={() => navegarA('seccion-qr')} className="elemento-menu">
                  <div className="icono-qr"></div>
                  QR
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="seccion-hero">
        <div className="overlay-hero"></div>
        <div className="contenido-hero">
          <h1 className="titulo-principal">ITQ ECOCONCIENCIA VERDE</h1>
          <p className="subtitulo-hero">Juntos podemos crear un futuro más sostenible</p>
          <div className="indicador-scroll">
            <ChevronDown className="flecha-scroll" />
          </div>
        </div>
      </section>

      {/* Sección Problema de Plásticos */}
      <section 
        id="problema-plasticos" 
        className={`seccion-contenido seccion-problema ${seccionVisible['problema-plasticos'] ? 'visible' : ''}`}
      >
        <div className="contenedor-seccion">
          <div className="contenido-texto">
            <div className="icono-seccion">
              <AlertTriangle size={48} />
            </div>
            <h2>¿Por qué son un problema los plásticos?</h2>
            <p>
              Los plásticos tardan entre 100 y 1000 años en descomponerse, acumulándose en 
              nuestros océanos, suelos y cadenas alimentarias. Cada año, millones de toneladas 
              de desechos plásticos contaminan nuestro planeta, afectando la vida marina y 
              nuestra propia salud.
            </p>
          </div>
          <div className="contenedor-imagen">
            <img 
              src="https://images.unsplash.com/photo-1618580298796-8c681e026369?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwyfHxwbGFzdGljJTIwcG9sbHV0aW9ufGVufDB8fHx8MTc1NDM2OTM5OHww&ixlib=rb-4.1.0&q=85"
              alt="Contaminación de plásticos"
              className="imagen-vertical"
            />
          </div>
        </div>
      </section>

      {/* Primer Video */}
      <section 
        id="primer-video" 
        className={`seccion-video ${seccionVisible['primer-video'] ? 'visible' : ''}`}
      >
        <div className="contenedor-video">
          <h2>El Impacto Real de los Plásticos</h2>
          <div className="reproductor-video">
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>Video: El Impacto Real de los Plásticos</p>
              <div className="video-bg">
                <img 
                  src="https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxwbGFzdGljJTIwcG9sbHV0aW9ufGVufDB8fHx8MTc1NDM2OTM5OHww&ixlib=rb-4.1.0&q=85"
                  alt="Video thumbnail"
                />
              </div>
            </div>
            <iframe
              src="https://www.youtube.com/embed/glsODVQm3A4?rel=0&modestbranding=1"
              title="Video sobre contaminación plástica"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="iframe-video"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Impacto Ambiental */}
      <section 
        id="impacto-ambiental" 
        className={`seccion-contenido seccion-impacto ${seccionVisible['impacto-ambiental'] ? 'visible' : ''}`}
      >
        <div className="contenedor-seccion">
          <div className="contenedor-imagen">
            <img 
              src="https://images.unsplash.com/photo-1719754519931-0e5763a44d36?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxwbGFzdGljJTIwcG9sbHV0aW9ufGVufDB8fHx8MTc1NDM2OTM5OHww&ixlib=rb-4.1.0&q=85"
              alt="Impacto ambiental"
              className="imagen-vertical"
            />
          </div>
          <div className="contenido-texto">
            <div className="icono-seccion">
              <Earth size={48} />
            </div>
            <h2>Impacto Ambiental Devastador</h2>
            <p>
              Los plásticos liberan micropartículas tóxicas que contaminan el agua que bebemos 
              y los alimentos que consumimos. La fauna marina ingiere estos desechos, causando 
              la muerte de especies enteras. Los ecosistemas se desequilibran y el cambio 
              climático se acelera.
            </p>
          </div>
        </div>
      </section>

      {/* Reciclaje */}
      <section 
        id="seccion-reciclaje" 
        className={`seccion-contenido seccion-reciclaje ${seccionVisible['seccion-reciclaje'] ? 'visible' : ''}`}
      >
        <div className="contenedor-seccion">
          <div className="contenido-texto">
            <div className="icono-seccion">
              <Recycle size={48} />
            </div>
            <h2>Reciclar: Darle nueva vida</h2>
            <p>
              El reciclaje convierte los desechos plásticos en nuevos productos útiles. 
              Separar correctamente nuestros residuos en contenedores específicos es el 
              primer paso para reducir la contaminación y crear una economía circular 
              más sostenible.
            </p>
          </div>
          <div className="contenedor-imagen">
            <img 
              src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmd8ZW58MHx8fHwxNzU0MzY5NDAyfDA&ixlib=rb-4.1.0&q=85"
              alt="Reciclaje"
              className="imagen-vertical"
            />
          </div>
        </div>
      </section>

      {/* Reutilizar */}
      <section 
        id="seccion-reutilizar" 
        className={`seccion-contenido seccion-reutilizar ${seccionVisible['seccion-reutilizar'] ? 'visible' : ''}`}
      >
        <div className="contenedor-seccion">
          <div className="contenedor-imagen">
            <img 
              src="https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg"
              alt="Reutilización"
              className="imagen-vertical"
            />
          </div>
          <div className="contenido-texto">
            <div className="icono-seccion">
              <Recycle size={48} />
            </div>
            <h2>Reutilizar: Creatividad sostenible</h2>
            <p>
              Antes de desechar, piensa en cómo puedes darle un segundo uso. Las botellas 
              pueden convertirse en macetas, los envases en organizadores. La reutilización 
              reduce la demanda de nuevos productos y alarga la vida útil de los materiales 
              existentes.
            </p>
          </div>
        </div>
      </section>

      {/* Rechazar */}
      <section 
        id="seccion-rechazar" 
        className={`seccion-contenido seccion-rechazar ${seccionVisible['seccion-rechazar'] ? 'visible' : ''}`}
      >
        <div className="contenedor-seccion">
          <div className="contenido-texto">
            <div className="icono-seccion">
              <AlertTriangle size={48} />
            </div>
            <h2>Rechazar: La mejor opción</h2>
            <p>
              Evita productos con exceso de empaque plástico. Elige alternativas sostenibles 
              como bolsas reutilizables, botellas de acero inoxidable y productos a granel. 
              Rechazar el plástico innecesario es la forma más efectiva de prevenir la 
              contaminación.
            </p>
          </div>
          <div className="contenedor-imagen">
            <img 
              src="https://images.unsplash.com/photo-1604187351574-c75ca79f5807?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxyZWN5Y2xpbmd8ZW58MHx8fHwxNzU0MzY5NDAyfDA&ixlib=rb-4.1.0&q=85"
              alt="Alternativas sostenibles"
              className="imagen-vertical"
            />
          </div>
        </div>
      </section>

      {/* Segundo Video */}
      <section 
        id="segundo-video" 
        className={`seccion-video ${seccionVisible['segundo-video'] ? 'visible' : ''}`}
      >
        <div className="contenedor-video">
          <h2>Soluciones para un Futuro Verde</h2>
          <div className="reproductor-video">
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>Video: Soluciones para un Futuro Verde</p>
              <div className="video-bg">
                <img 
                  src="https://images.pexels.com/photos/1933386/pexels-photo-1933386.jpeg"
                  alt="Video thumbnail"
                />
              </div>
            </div>
            <iframe
              src="https://www.youtube.com/embed/iqaIJekthXA?rel=0&modestbranding=1"
              title="Video sobre soluciones ambientales"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="iframe-video"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Sección QR */}
      <section 
        id="seccion-qr" 
        className={`seccion-qr ${seccionVisible['seccion-qr'] ? 'visible' : ''}`}
      >
        <div className="contenedor-qr">
          <h2>Comparte tu compromiso</h2>
          <p>Escanea el código QR y únete a nuestra comunidad verde</p>
          <div className="imagen-qr-container">
            <div className="qr-visual">
              <div className="qr-background">
                <img 
                  src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmd8ZW58MHx8fHwxNzU0MzY5NDAyfDA&ixlib=rb-4.1.0&q=85"
                  alt="Fondo reciclaje"
                  className="qr-bg-image"
                />
              </div>
              <div 
                className="qr-code-container"
                onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSfm4yvmnhAtCxRZ7W7vIHcFY11L900ebAMzKm5pv9EEKcg-bw/viewform', '_blank')}
              >
                <div className="qr-pattern">
                  <div className="qr-square"></div>
                  <div className="qr-square"></div>
                  <div className="qr-square"></div>
                  <div className="qr-center">QR</div>
                </div>
                <p>Click para acceder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pie-pagina">
        <div className="contenido-footer">
          <div className="linea-separadora"></div>
          <p>© 2025 ITQ Ecoconciencia Verde - Todos los derechos reservados.</p>
          <p>Educando para un planeta más limpio y sostenible.</p>
        </div>
      </footer>
    </div>
  );
};

export default PaginaEcoconciencia;