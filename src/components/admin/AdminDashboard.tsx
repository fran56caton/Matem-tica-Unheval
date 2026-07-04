import { Users, FileText, Activity, ImageIcon } from 'lucide-react';

export function AdminDashboard() {
  const stats = [
    { name: 'Docentes Activos', value: '45', icon: Users, trend: '+2' },
    { name: 'Publicaciones', value: '128', icon: FileText, trend: '+12' },
    { name: 'Eventos Próximos', value: '4', icon: Activity, trend: '0' },
    { name: 'Fotos Museo', value: '892', icon: ImageIcon, trend: '+14' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">{stat.name}</p>
              <h3 className="text-3xl font-display font-bold text-white mt-1">{stat.value}</h3>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500/10 blur-2xl rounded-full pointer-events-none" />
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="glass rounded-2xl p-6 border border-white/5">
          <h3 className="font-medium mb-4">Actividad Reciente</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium">Nueva noticia publicada</p>
                  <p className="text-xs text-gray-500">Hace {i * 2} horas</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass rounded-2xl p-6 border border-white/5">
          <h3 className="font-medium mb-4">Estado del Sistema</h3>
          <div className="space-y-4">
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Base de datos</span>
                <span className="text-green-400 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/> Online</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Almacenamiento (Cloudinary)</span>
                <span className="text-white">45% utilizado</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Tráfico hoy</span>
                <span className="text-white">1,245 visitas</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
