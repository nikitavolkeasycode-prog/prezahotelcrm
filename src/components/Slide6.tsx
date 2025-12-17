import { motion } from 'motion/react';

export function Slide6() {
  const modules = [
    { icon: '📅', title: 'Бронирования', desc: 'Календарь/список, создание, изменение.', color: 'from-blue-500 to-indigo-500' },
    { icon: '👥', title: 'Гости (CRM)', desc: 'Поиск, редактирование, управление VIP-статусом.', color: 'from-green-500 to-emerald-500' },
    { icon: '🏨', title: 'Комнаты', desc: 'Управление номерным фондом, статусами (Available, Occupied, Maintenance).', color: 'from-purple-500 to-pink-500' },
    { icon: '📊', title: 'Статистика', desc: 'Аналитическая панель с ключевыми показателями (доход, загрузка, распределение гостей).', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Реализация: Интерфейс и Модули
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-slate-700 mb-6"
      >
        Главное окно с вкладками для логического разделения функций:
      </motion.p>

      <div className="grid grid-cols-2 gap-4">
        {modules.map((module, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ 
              delay: 0.3 + index * 0.1,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            }}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <motion.div 
                whileHover={{ 
                  scale: 1.2, 
                  rotate: 360,
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className={`w-14 h-14 bg-gradient-to-br ${module.color} text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg text-2xl`}
              >
                {module.icon}
              </motion.div>
              <div>
                <h3 className="bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent mb-2">
                  {module.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {module.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
