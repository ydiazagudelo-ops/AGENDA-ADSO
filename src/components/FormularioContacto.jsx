// src/components/FormularioContacto.jsx
import { useState } from "react";

function FormularioContacto({ onAgregar, mensajeExito }) {
  // Estado principal del formulario
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    etiqueta: "",
  });

  // Estado para almacenar los mensajes de error por cada campo (Clase 8)
  const [errores, setErrores] = useState({
    nombre: "",
    telefono: "",
    correo: "",
  });

  // Estado que controla el feedback visual y bloquea clics repetidos
  const [enviando, setEnviando] = useState(false);

  // Manejador del cambio de los inputs
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  // Función encargada de validar todos los campos del formulario
  function validarFormulario() {
    const nuevosErrores = { nombre: "", telefono: "", correo: "" };

    // 1. Validación de nombre (.trim() evita el envío de puros espacios)
    if (!form.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    }

    // 2. Validación de teléfono obligatoria
    if (!form.telefono.trim()) {
      nuevosErrores.telefono = "El teléfono es obligatorio.";
    } 
    // MINI RETO: Validar longitud mínima de 7 caracteres para el teléfono
    else if (form.telefono.trim().length < 7) {
      nuevosErrores.telefono = "El teléfono debe tener al menos 7 dígitos.";
    }

    // 3. Validación de correo electrónico
    if (!form.correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio.";
    } else if (!form.correo.includes("@")) {
      nuevosErrores.correo = "El correo debe contener @.";
    }

    setErrores(nuevosErrores);

    // Retorna true solo si no hay ningún mensaje de error guardado
    return !nuevosErrores.nombre && !nuevosErrores.telefono && !nuevosErrores.correo;
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    const esValido = validarFormulario();
    if (!esValido) return; // Detiene el flujo de ejecución si hay errores

    try {
      setEnviando(true);
      // Ejecuta la acción asíncrona pasada por el componente padre
      await onAgregar(form);
      
      // Si fue exitoso, limpia los campos del formulario
      setForm({ nombre: "", telefono: "", correo: "", etiqueta: "" });
      setErrores({ nombre: "", telefono: "", correo: "" });
    } catch (error) {
      // Los errores asíncronos de la API los manejará la App principal
    } finally {
      // Bloque finally: siempre se ejecuta para restablecer el botón
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="bg-white shadow-md rounded-2xl p-6 space-y-4 mb-8 border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-2">Nuevo contacto</h2>
      
      {/* MINI RETO: Mensaje de éxito al guardar */}
      {mensajeExito && (
        <div className="p-3 bg-green-50 text-green-700 rounded-xl text-sm font-medium border border-green-200 animate-fade-in">
          ✓ {mensajeExito}
        </div>
      )}

      {/* Campo Nombre */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
        <input
          type="text"
          name="nombre"
          placeholder="Ej: Camila Pérez"
          value={form.nombre}
          onChange={onChange}
          className={`w-full rounded-xl border p-3 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
            errores.nombre ? "border-red-400 focus:ring-red-200" : "border-gray-300"
          }`}
        />
        {errores.nombre && <p className="mt-1 text-xs text-red-600 font-medium">{errores.nombre}</p>}
      </div>

      {/* Campo Teléfono */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono *</label>
        <input
          type="text"
          name="telefono"
          placeholder="Ej: 3001234567"
          value={form.telefono}
          onChange={onChange}
          className={`w-full rounded-xl border p-3 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
            errores.telefono ? "border-red-400 focus:ring-red-200" : "border-gray-300"
          }`}
        />
        {errores.telefono && <p className="mt-1 text-xs text-red-600 font-medium">{errores.telefono}</p>}
      </div>

      {/* Campo Correo */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Correo *</label>
        <input
          type="text"
          name="correo"
          placeholder="Ej: camila@sena.edu.co"
          value={form.correo}
          onChange={onChange}
          className={`w-full rounded-xl border p-3 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all ${
            errores.correo ? "border-red-400 focus:ring-red-200" : "border-gray-300"
          }`}
        />
        {errores.correo && <p className="mt-1 text-xs text-red-600 font-medium">{errores.correo}</p>}
      </div>

      {/* Campo Etiqueta */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Etiqueta (opcional)</label>
        <input
          type="text"
          name="etiqueta"
          placeholder="Ej: Trabajo, SENA, Familia"
          value={form.etiqueta}
          onChange={onChange}
          className="w-full rounded-xl border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
        />
      </div>

      {/* Botón Dinámico de Envío */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={enviando}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-semibold shadow-sm transition-all text-center"
        >
          {enviando ? "Guardando..." : "Agregar contacto"}
        </button>
      </div>
    </form>
  );
}

export default FormularioContacto;