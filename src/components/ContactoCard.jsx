// src/components/ContactoCard.jsx
function ContactoCard({ contacto, onEliminar }) {
  const { id, nombre, telefono, correo, etiqueta } = contacto;

  return (
    <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-5 flex justify-between items-center hover:shadow-md transition-all">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900 text-base">{nombre}</h3>
          {etiqueta && (
            <span className="bg-purple-50 text-purple-700 text-xs px-2 py-0.5 rounded-full font-medium border border-purple-100">
              {etiqueta}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600">📞 {telefono}</p>
        <p className="text-sm text-gray-500">✉ {correo}</p>
      </div>
      
      <button
        onClick={() => onEliminar(id)}
        className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-colors text-sm font-medium"
        title="Eliminar contacto"
      >
        Eliminar
      </button>
    </div>
  );
}

export default ContactoCard;