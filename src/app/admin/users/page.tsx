import { CreateUserForm } from '@/components/create-user-form'

export default function AdminUsersPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Administración de Usuarios</h1>
      
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <CreateUserForm />
        </div>
        
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Usuarios Existentes</h2>
          <div className="space-y-2 text-sm">
            <div className="p-3 bg-gray-50 rounded-md">
              <p><strong>Email:</strong> admin@test.com</p>
              <p><strong>Nombre:</strong> Usuario Admin</p>
              <p><strong>Rol:</strong> admin</p>
              <p><strong>Contraseña:</strong> password</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-md">
              <p><strong>Email:</strong> usuario@test.com</p>
              <p><strong>Nombre:</strong> Usuario Demo</p>
              <p><strong>Rol:</strong> user</p>
              <p><strong>Contraseña:</strong> 123456</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h3 className="font-semibold text-blue-800 mb-2">Instrucciones:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Usa las credenciales existentes para probar el login</li>
              <li>• Crea nuevos usuarios con el formulario</li>
              <li>• Los usuarios se guardan en src/data/users.json</li>
              <li>• Las contraseñas se almacenan en texto plano (solo para desarrollo)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}