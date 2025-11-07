import { useState, useEffect } from "react";

export default function ModalEvento({ onClose, onSave, evento }) {
  const [form, setForm] = useState({
    nombre: "",
    slug: "",
    descripcion: "",
    logo_url: "",
    banner_url: "",
    fecha_inicio: "",
    fecha_fin: "",
  });

  useEffect(() => {
    if (evento) setForm(evento);
  }, [evento]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6"
      >
        <h2 className="text-xl font-bold mb-4 text-gray-700">
          {evento ? "Editar Evento" : "Nuevo Evento"}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="slug"
            placeholder="Slug (ej: tradex-2025)"
            value={form.slug}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <input
            type="date"
            name="fecha_inicio"
            value={form.fecha_inicio || ""}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="date"
            name="fecha_fin"
            value={form.fecha_fin || ""}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        </div>

        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-3 h-24"
        />

        <div className="flex justify-end mt-6 space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {evento ? "Guardar cambios" : "Crear"}
          </button>
        </div>
      </form>
    </div>
  );
}
