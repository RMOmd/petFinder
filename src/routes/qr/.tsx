import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/qr/$token')({
  component: QRPage,
})

function QRPage() {
  const { token } = Route.useParams()
  
  const petData = {
    name: 'Питомец',
    type: 'Кошка',
    description: 'Найденный питомец',
    ownerName: 'Хозяин',
    specialNotes: 'Особые приметы',
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center">
          <span className="text-6xl">🐱</span>
          <h1 className="mt-4 text-2xl font-bold text-white">{petData.name}</h1>
          <p className="text-white/90">{petData.type}</p>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Описание</p>
            <p className="text-gray-900">{petData.description}</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Хозяин</p>
            <p className="text-gray-900">{petData.ownerName}</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Особые приметы</p>
            <p className="text-gray-900">{petData.specialNotes}</p>
          </div>
          
          <a
            href={`/chat/${token}`}
            className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition-colors"
          >
            📱 Написать хозяину
          </a>
          
          <p className="text-center text-sm text-gray-500">
            Token: {token}
          </p>
        </div>
      </div>
    </div>
  )
}
