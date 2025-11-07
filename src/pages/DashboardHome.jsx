export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-gray-700">
        Panel Principal
      </h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white shadow rounded-lg p-4 text-center">
          <h2 className="text-gray-500">Eventos</h2>
          <p className="text-3xl font-semibold text-blue-600">12</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4 text-center">
          <h2 className="text-gray-500">Admins</h2>
          <p className="text-3xl font-semibold text-green-600">5</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4 text-center">
          <h2 className="text-gray-500">Usuarios</h2>
          <p className="text-3xl font-semibold text-purple-600">320</p>
        </div>
      </div>
    </div>
  );
}
