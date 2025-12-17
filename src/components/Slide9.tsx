import { motion } from 'motion/react';

export function Slide9() {
  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Заключение и Перспективы
      </motion.h1>
      
      <div className="space-y-6">
        {/* Result */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          whileHover={{ scale: 1.03 }}
          className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-6 rounded-2xl shadow-2xl text-white"
        >
          <h3 className="mb-2">Результат работы</h3>
          <p>
            Разработан полнофункциональный прототип <strong>«Hotel CRM System»</strong> – 
            desktop-приложение для автоматизации АРМ администратора гостиницы.
          </p>
        </motion.div>

        {/* Completed */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02, x: 5 }}
          className="bg-white p-6 rounded-2xl shadow-xl border-l-4 border-green-500"
        >
          <h3 className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Выполнено:
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-slate-700">
            {[
              'Анализ и проектирование системы.',
              'Реализация на .NET 9 / WPF (MVVM) с БД SQLite.',
              'Тестирование, подтвердившее соответствие требованиям.'
            ].map((item, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ x: 5, color: '#10b981' }}
              >
                {item}
              </motion.li>
            ))}
          </ol>
        </motion.div>

        {/* Future Prospects */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02, x: -5 }}
          className="bg-white p-6 rounded-2xl shadow-xl border-l-4 border-purple-500"
        >
          <h3 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Перспективы развития:
          </h3>
          <div className="space-y-3">
            {[
              'Добавление модуля онлайн-бронирования.',
              'Интеграция с платежными системами и бухгалтерским ПО.',
              'Развертывание клиент-серверной версии на SQL Server.'
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-3"
              >
                <motion.div 
                  animate={{ 
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  className="w-2 h-2 bg-purple-500 rounded-full mt-2"
                />
                <p className="text-slate-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
