// src/App.jsx
import { useState, useEffect } from "react";
import FormularioContacto from "./components/FormularioContacto";
import ContactoCard from "./components/ContactoCard";

function App() {
  const [contactos, setContactos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [errorGlobal, setErrorGlobal] = useState("");
  const [exitoMensaje, setExitoMensaje] = useState("");
  
  // Interruptor de depuración de UX para simular caídas de la API
  const [servidorActivo, setServidorActivo] = useState(true);

  // Carga de datos iniciales simulando llamada fetch
  useEffect(() => {
    const cargarContactosIniciales = async () => {
      try {
        setCargando(true);
        setErrorGlobal("");
        
        // Simulación de retraso de red de 1 segundo
        await new Promise((resolve) => setTimeout(resolve, 6000));

        if (!servidorActivo) throw new Error("API Offline");

        const iniciales = [
          { id: 1, nombre: "Gustavo Bolaños", telefono: "3007654321", correo: "gbolanos@sena.edu.co", etiqueta: "Instructor" },
          { id: 2, nombre: "Camila Pérez", telefono: "3159876543", correo: "camila@sena.edu.co", etiqueta: "SENA" }
        ];
        setContactos(iniciales);
      } catch (err) {
        setErrorGlobal("No se pudieron cargar los contactos. Verifica que el servidor de base de datos esté encendido e intenta de nuevo.");
      } finally {
        setCargando(false);
      }
    };

    cargarContactosIniciales();
  }, [servidorActivo]);

  // Manejador asíncrono para añadir un contacto a la base de datos simulada
  const handleAgregarContacto = async (nuevoForm) => {
  setErrorGlobal("");
  setExitoMensaje("");

    // Simula el tiempo que tarda el servidor en guardar (1.5s para ver el "Guardando...")
   await new Promise((resolve) => setTimeout(resolve, 6000));

  // Si el switch está en DESCONECTADO (Rojo), activamos el error global inmediatamente
  if (!servidorActivo) {
    setErrorGlobal("No se pudo guardar el contacto debido a una falla en el servidor. Intenta de nuevo en unos momentos.");
    throw new Error("Falla de API"); // Detiene el formulario para que no se borren tus datos
  }

   // Si el switch está en CONECTADO (Verde), guarda el contacto con éxito
  const nuevoContacto = {
    ...nuevoForm,
    id: Date.now(),
  };

  setContactos((prev) => [...prev, nuevoContacto]);
  setExitoMensaje("Contacto guardado correctamente");
  setTimeout(() => setExitoMensaje(""), 4000);
};

  // Manejador para eliminar contactos
  const handleEliminarContacto = (id) => {
    setContactos((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Cabecera y Herramienta de pruebas de UX */}
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100 gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900">Agenda ADSO v6</h1>
            <p className="text-xs text-gray-500 font-medium">Clase 8: Validaciones y UX Controlada</p>
          </div>
          
          {/* Switch interactivo para evidencias en Classroom */}
          <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
            <span className="text-xs font-semibold text-gray-700">Estado de la API:</span>
            <button
              onClick={() => setServidorActivo(!servidorActivo)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                servidorActivo ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {servidorActivo ? "● Conectado (Normal)" : "○ Desconectado (Simular Error)"}
            </button>
          </div>
        </header>

        {/* Mensaje de Error Global de la API (Formato Amigable Humano) */}
        {errorGlobal && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl shadow-sm text-sm font-medium">
            <p className="font-bold mb-1">⚠️ Error de Comunicación</p>
            <p>{errorGlobal}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Columna Izquierda: Formulario */}
          <div>
            <FormularioContacto 
              onAgregar={handleAgregarContacto} 
              mensajeExito={exitoMensaje}
            />
          </div>

          {/* Columna Derecha: Vista de lista */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Lista de Contactos</h2>
            
            {cargando ? (
              <p className="text-sm text-gray-500 italic">Consultando datos con el servidor de la agenda...</p>
            ) : contactos.length === 0 ? (
              <p className="text-sm text-gray-400 bg-white p-6 rounded-2xl border border-dashed text-center">
                No hay contactos registrados en la agenda.
              </p>
            ) : (
              <div className="space-y-3">
                {contactos.map((contacto) => (
                  <ContactoCard
                    key={contacto.id}
                    contacto={contacto}
                    onEliminar={handleEliminarContacto}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;