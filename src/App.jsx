import "./App.css";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";




function App() {

  // Arreglo de objetos
  const temas = [
    {
      id: 1,
      titulo: "¿Qué es el Bordado Computarizado?",
      descripcion:
        "Es una técnica que utiliza máquinas controladas por software para crear diseños bordados de manera automática y precisa."
    },
    {
      id: 2,
      titulo: "Digitalización de Diseños",
      descripcion:
        "Consiste en convertir imágenes o dibujos en archivos que las máquinas de bordado pueden interpretar."
    },
    {
      id: 3,
      titulo: "Máquinas de Bordado",
      descripcion:
        "Son equipos especializados que ejecutan patrones digitales mediante agujas y diferentes colores de hilo."
    },
    {
      id: 4,
      titulo: "Aplicaciones",
      descripcion:
        "Se utilizan en uniformes, prendas deportivas, publicidad textil, decoración y personalización de productos."
    },
    {
      id: 5,
      titulo: "Ventajas",
      descripcion:
        "Ofrece precisión, rapidez, repetibilidad y una alta calidad en los acabados textiles."
    },
      {
      id: 6,
      titulo: "Insumos",
      descripcion:
        "Hilos de poliester de varios colores, entretela y agujas."
    },
       {
      id: 7,
      titulo: "Software de digitalización",
      descripcion:
        "Son importantes ya que con esto nos facilitada la trazada de puntadas."
    },
       {
      id: 8,
      titulo: "Wilcom E4.1",
      descripcion:
        "El mejor software de bordado en el mercado."
    }

  ];

  // Uso de ciclo FOR tradicional
  let totalTemas = 0;

  for (let i = 0; i < temas.length; i++) {
    totalTemas++;
  }

  // Función normal
  function mensajeTemas() {
    alert(`Existen ${totalTemas} temas académicos disponibles.`);
  }

  return (
    <>
      <Navbar />

      <Hero />

      <section className="info-section">

        <h2>Conceptos Fundamentales</h2>

        <p>
          Explora los principales conceptos relacionados con los
          bordados computarizados.
        </p>

        <button
          className="btn-info"
          onClick={mensajeTemas}
        >
          Ver cantidad de temas
        </button>

        <div className="cards-container">

          {temas.map((tema) => (
            <Card
              key={tema.id}
              titulo={tema.titulo}
              descripcion={tema.descripcion}
            />
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default App;