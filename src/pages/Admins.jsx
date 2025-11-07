import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";
import api from "../api/axiosConfig";
import ModalAdmin from "../components/ModalAdmin";
import ModalAsignarEventos from "../components/ModalAsignarEventos";

export default function Admins() {
    const { logout } = useAuth();
    const { startLoading, stopLoading, showToast } = useUI();

    const [admins, setAdmins] = useState([]);
    const [adminAsignar, setAdminAsignar] = useState(null);

    const [showModal, setShowModal] = useState(false);
    const [adminEditar, setAdminEditar] = useState(null);

    const cargarAdmins = async () => {
        startLoading();
        try {
            const res = await api.get("/admins");
            setAdmins(res.data);
        } catch (err) {
            console.error(err);
            showToast("Error al cargar admins", "error");
            if (err.response?.status === 403) logout();
        } finally {
            stopLoading();
        }
    };

    useEffect(() => {
        cargarAdmins();
    }, []);

    const abrirModal = (admin = null) => {
        setAdminEditar(admin);
        setShowModal(true);
    };

    const cerrarModal = () => {
        setShowModal(false);
        setAdminEditar(null);
    };

    const handleGuardar = async (admin) => {
        startLoading();
        try {
            if (admin.id) {
                await api.put(`/admins/${admin.id}`, admin);
                showToast("Admin actualizado correctamente ✅");
            } else {
                await api.post("/admins", admin);
                showToast("Admin creado correctamente 🎉");
            }
            cerrarModal();
            await cargarAdmins();
        } catch (err) {
            console.error(err);
            showToast("Error al guardar admin", "error");
        } finally {
            stopLoading();
        }
    };


    const handleEliminar = async (id) => {
        if (!confirm("¿Eliminar este admin?")) return;
        startLoading();
        try {
            await api.delete(`/admins/${id}`);
            showToast("Admin eliminado 🗑️", "success");
            await cargarAdmins();
        } catch (err) {
            console.error(err);
            showToast("Error al eliminar admin", "error");
        } finally {
            stopLoading();
        }
    };

    const toggleActivo = async (id, nuevoEstado) => {
        startLoading();
        try {
            const res = await api.put(`/admins/${id}/estado`, { activo: nuevoEstado ? 1 : 0 });
            showToast(res.data.mensaje, "success");
            setAdmins((prev) =>
                prev.map((a) => (a.id === id ? { ...a, activo: nuevoEstado } : a))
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
                <h1 className="text-2xl font-bold text-gray-700">👥 Gestión de Admins</h1>
                <button
                    onClick={() => abrirModal()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                >
                    + Nuevo Admin
                </button>
            </header>

            <table className="w-full bg-white rounded-lg shadow">
                <thead className="bg-gray-100 text-gray-600 uppercase text-sm">
                    <tr>

                        <th className="text-left py-3 px-4">ID</th>
                        <th className="text-left py-3 px-4">Nombre</th>
                        <th className="text-left py-3 px-4">Email</th>
                        {/* <th className="text-left py-3 px-4">Teléfono</th> */}
                        <th className="text-center py-3 px-4">Activo</th>
                        <th className="text-center py-3 px-4">Acciones</th>
                        <th className="text-center py-3 px-4">Eventos</th>

                    </tr>
                </thead>
                <tbody>
                    {admins.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="text-center text-gray-500 py-4">
                                No hay admins registrados
                            </td>
                        </tr>
                    ) : (
                        admins.map((ad) => (
                            <tr key={ad.id} className="border-b hover:bg-gray-50 transition">
                                <td className="py-2 px-4">{ad.id}</td>
                                <td className="py-2 px-4">{ad.nombre}</td>
                                <td className="py-2 px-4">{ad.email}</td>
                                {/* <td className="py-2 px-4">{ad.telefono || "-"}</td> */}
                                <td className="text-center py-2 px-4">
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={!!ad.activo}
                                            onChange={(e) => toggleActivo(ad.id, e.target.checked)}
                                            className="sr-only"
                                        />
                                        <div
                                            className={`w-10 h-5 flex items-center rounded-full p-1 duration-300 ease-in-out ${ad.activo ? "bg-green-400" : "bg-gray-300"
                                                }`}
                                        >
                                            <div
                                                className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${ad.activo ? "translate-x-5" : ""
                                                    }`}
                                            ></div>
                                        </div>
                                    </label>
                                </td>

                                <td className="py-2 px-4 text-center space-x-2">
                                    <button
                                        onClick={() => abrirModal(ad)}
                                        className="bg-yellow-400 px-3 py-1 rounded text-white text-sm hover:bg-yellow-500"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => setAdminAsignar(ad)}
                                        className="bg-indigo-500 px-3 py-1 rounded text-white text-sm hover:bg-indigo-600"
                                    >
                                        Asignar eventos
                                    </button>
                                    <button
                                        onClick={() => handleEliminar(ad.id)}
                                        className="bg-red-500 px-3 py-1 rounded text-white text-sm hover:bg-red-600"
                                    >
                                        Eliminar
                                    </button>
                                </td>

                                <td className="text-center py-2 px-4 text-gray-600">
                                    {ad.total_eventos || 0}
                                </td>

                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            {showModal && (
                <ModalAdmin
                    onClose={() => {
                        setShowModal(false);
                        setAdminEditar(null);
                        cargarAdmins(); // 🔁 Refresca la lista cuando se cierra el modal
                    }}
                    onSave={handleGuardar}
                    admin={adminEditar}
                />
            )}

            {adminAsignar && (
                <ModalAsignarEventos
                    admin={adminAsignar}
                    onClose={() => {
                        setAdminAsignar(null);
                        cargarAdmins(); // 🔁 refresca el total_eventos
                    }}
                />
            )}


        </div>
    );
}
