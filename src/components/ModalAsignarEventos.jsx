import { useEffect, useState } from "react";
import { useUI } from "../context/UIContext";
import api from "../api/axiosConfig";

export default function ModalAsignarEventos({ admin, onClose }) {
  const { startLoading, stopLoading, showToast } = useUI();
  const [eventos, setEventos] = useState([]);
  const [asignados, setAsignados] = useState(new Set());
  const [saving, setSaving] = useState(false);

  // 🔹 Cargar todos los eventos y los ya asignados a este admin
  useEffect(() => {
    const fetchData = async () => {
      startLoading();
      try {
        // 📦 Pedimos todos los eventos y los que ya están asignados al admin
        const [todos, asignadosRes] = await Promise.all([
          api.get("/eventos"),
          api.get(`/asignaciones/admin/${admin.id}`)
        ]);

        setEventos(todos.data);
        setAsignados(new Set(asignadosRes.data.map((e) => e.id)));
      } catch (err) {
        console.error(err);
        showToast("Error al cargar asignaciones", "error");
      } finally {
        stopLoading();
      }
    };
    fetchData();
  }, [admin]);

  // 🔄 Maneja selección/deselección
  const handleToggle = (eventoId) => {
    setAsignados((prev) => {
      const nuevo = new Set(prev);
      if (nuevo.has(eventoId)) nuevo.delete(eventoId);
      else nuevo.add(eventoId);
      return nuevo;
    });
  };

  // 💾 Guardar cambios (sincronizar con el backend)
  const handleGuardar = async () => {
    setSaving(true);
    startLoading();
    try {
      // Obtener asignaciones actuales en BD
      const { data: actuales } = await api.get(`/asignaciones/admin/${admin.id}`);
      const actualesIds = new Set(actuales.map((a) => a.id));

      const nuevos = [...asignados].filter((id) => !actualesIds.has(id));
      const eliminados = [...actualesIds].filter((id) => !asignados.has(id));

      const promesas = [];

      // Agregar nuevas asignaciones
      nuevos.forEach((id) =>
        promesas.push(api.post("/asignaciones", { evento_id: id, admin_id: admin.id }))
      );

      // Eliminar las que ya no están
      eliminados.forEach((id) =>
        promesas.push(
          api.delete("/asignaciones", {
            data: { evento_id: id, admin_id: admin.id },
          })
        )
      );

      await Promise.all(promesas);
      showToast("Asignaciones actualizadas correctamente ✅");
      onClose();
    } catch (err) {
      console.error(err);
      showToast("Error al guardar asignaciones", "error");
    } finally {
      setSaving(false);
      stopLoading();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">
        <h2 className="text-xl font-semibold mb-4">
          Asignar eventos a{" "}
          <span className="text-blue-600 font-medium">{admin.nombre}</span>
        </h2>

        <div className="max-h-80 overflow-y-auto border rounded-md divide-y">
          {eventos.length === 0 ? (
            <p className="text-center text-gray-500 py-4">
              No hay eventos disponibles
            </p>
          ) : (
            eventos.map((ev) => (
              <label
                key={ev.id}
                className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 cursor-pointer"
              >
                <span className="truncate">{ev.nombre}</span>
                <input
                  type="checkbox"
                  checked={asignados.has(ev.id)}
                  onChange={() => handleToggle(ev.id)}
                  className="h-4 w-4 accent-blue-600"
                />
              </label>
            ))
          )}
        </div>

        <div className="flex justify-end mt-4 space-x-2">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
            disabled={saving}
          >
            Cancelar
          </button>
          <button
            onClick={handleGuardar}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={saving}
          >
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </div>
    </div>
  );
}
