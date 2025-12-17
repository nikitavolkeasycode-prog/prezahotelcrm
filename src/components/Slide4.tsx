import { motion } from 'motion/react';

export function Slide4() {
  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Проектирование: Архитектура и Технологии
      </motion.h1>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Architecture */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.03, rotate: 1 }}
          className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-purple-500"
        >
          <h3 className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">Архитектура</h3>
          <p className="text-slate-700 mb-4">
            Трехслойная с паттерном <strong>MVVM</strong> (Model-View-ViewModel).
          </p>
          <div className="space-y-3">
            <motion.div 
              whileHover={{ x: 5, scale: 1.02 }}
              className="bg-gradient-to-r from-purple-50 to-purple-100 p-3 rounded-lg border-l-4 border-purple-500 shadow-sm"
            >
              <strong className="text-purple-700">View (WPF/XAML):</strong>
              <p className="text-slate-600">Отвечает за интерфейс.</p>
            </motion.div>
            <motion.div 
              whileHover={{ x: 5, scale: 1.02 }}
              className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-3 rounded-lg border-l-4 border-indigo-500 shadow-sm"
            >
              <strong className="text-indigo-700">ViewModel (C#):</strong>
              <p className="text-slate-600">Содержит бизнес-логику и команды.</p>
            </motion.div>
            <motion.div 
              whileHover={{ x: 5, scale: 1.02 }}
              className="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded-lg border-l-4 border-green-500 shadow-sm"
            >
              <strong className="text-green-700">Model (EF Core):</strong>
              <p className="text-slate-600">Сущности и доступ к данным.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.03, rotate: -1 }}
          className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-green-500"
        >
          <h3 className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">Технологический стек</h3>
          <div className="space-y-3">
            {[
              { title: "Фронтенд:", text: "WPF / XAML (богатый desktop-интерфейс).", color: "indigo" },
              { title: "Бэкенд:", text: ".NET 9 (C#) (высокая производительность).", color: "purple" },
              { title: "База данных:", text: "SQLite (легкая, встраиваемая).", color: "blue" },
              { title: "ORM:", text: "Entity Framework Core 9 (удобная работа с БД).", color: "green" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-3"
              >
                <motion.div 
                  animate={{ 
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                  className={`w-2 h-2 bg-${item.color}-500 rounded-full mt-2`}
                  style={{ backgroundColor: `rgb(${item.color === 'indigo' ? '99, 102, 241' : item.color === 'purple' ? '168, 85, 247' : item.color === 'blue' ? '59, 130, 246' : '34, 197, 94'})` }}
                />
                <div>
                  <strong className="text-slate-800">{item.title}</strong>
                  <p className="text-slate-600">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
