import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";
import api from "../api/axiosConfig";
import ModalEvento from "../components/ModalEvento";

export default function Eventos() {
  const { logout } = useAuth();
  const { startLoading, stopLoading, showToast } = useUI();

  const [eventos, setEventos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [eventoEditar, setEventoEditar] = useState(null);

  const cargarEventos = async () => {
    startLoading();
    try {
      const res = await api.get("/eventos");
      setEventos(res.data);
    } catch (err) {
      console.error(err);
      showToast("Error al cargar eventos", "error");
      if (err.response?.status === 403) logout();
    } finally {
      stopLoading();
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  const abrirModal = (evento = null) => {
    setEventoEditar(evento);
    setShowModal(true);
  };

  const cerrarModal = () => {
    setShowModal(false);
    setEventoEditar(null);
  };

  const handleGuardar = async (evento) => {
    startLoading();
    try {
      if (evento.id) {
        await api.put(`/eventos/${evento.id}`, evento);
        showToast("Evento actualizado correctamente ✅");
      } else {
        await api.post("/eventos", evento);
        showToast("Evento creado correctamente 🎉");
      }
      cerrarModal();
      await cargarEventos();
    } catch (err) {
      console.error(err);
      showToast("Error al guardar evento", "error");
    } finally {
      stopLoading();
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm("¿Eliminar este evento?")) return;
    startLoading();
    try {
      await api.delete(`/eventos/${id}`);
      showToast("Evento eliminado 🗑️", "success");
      await cargarEventos();
    } catch (err) {
      console.error(err);
      showToast("Error al eliminar evento", "error");
    } finally {
      stopLoading();
    }
  };

  const toggleActivo = async (id, nuevoEstado) => {
    startLoading();
    try {
      const res = await api.patch(`/eventos/${id}/estado`, { activo: nuevoEstado });

      showToast(res.data.mensaje, "success");
      setEventos((prev) =>
        prev.map((e) => (e.id === id ? { ...e, activo: nuevoEstado } : e))
      );
    } catch (err) {
      console.error(err);
      showToast("Error al cambiar estado", "error");
    } finally {
      stopLoading();
    }
  };

  return (
    <div>
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-700">🎟️ Gestión de Eventos</h1>
        <button
          onClick={() => abrirModal()}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          + Nuevo Evento
        </button>
      </header>

      <table className="w-full bg-white rounded-lg shadow">
        <thead className="bg-gray-100 text-gray-600 uppercase text-sm">
          <tr>
            <th className="text-left py-3 px-4">Nombre</th>
            <th className="text-left py-3 px-4">Slug</th>
            <th className="text-left py-3 px-4">Inicio</th>
            <th className="text-left py-3 px-4">Fin</th>
            <th className="text-center py-3 px-4">Activo</th>
            <th className="text-center py-3 px-4">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {eventos.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center text-gray-500 py-4">
                No hay eventos registrados
              </td>
            </tr>
          ) : (
            eventos.map((ev) => (
              <tr key={ev.id} className="border-b hover:bg-gray-50 transition">
                <td className="py-2 px-4">{ev.nombre}</td>
                <td className="py-2 px-4 text-gray-500">{ev.slug}</td>
                <td className="py-2 px-4">{ev.fecha_inicio || "-"}</td>
                <td className="py-2 px-4">{ev.fecha_fin || "-"}</td>
                <td className="text-center py-2 px-4">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!ev.activo}
                      onChange={(e) => toggleActivo(ev.id, e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-10 h-5 flex items-center rounded-full p-1 duration-300 ease-in-out ${
                        ev.activo ? "bg-green-400" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${
                          ev.activo ? "translate-x-5" : ""
                        }`}
                      ></div>
                    </div>
                  </label>
                </td>
                <td className="py-2 px-4 text-center space-x-2">
                  <button
                    onClick={() => abrirModal(ev)}
                    className="bg-yellow-400 px-3 py-1 rounded text-white text-sm hover:bg-yellow-500"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleEliminar(ev.id)}
                    className="bg-red-500 px-3 py-1 rounded text-white text-sm hover:bg-red-600"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showModal && (
        <ModalEvento
          onClose={cerrarModal}
          onSave={handleGuardar}
          evento={eventoEditar}
        />
      )}
    </div>
  );
}
