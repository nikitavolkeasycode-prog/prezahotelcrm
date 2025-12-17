import { motion } from 'motion/react';

export function Slide8() {
  const testItems = [
    'Корректное создание бронирований и гостей.',
    'Блокировка бронирования занятого номера.',
    'Работу системы лояльности (начисление/списание бонусов).',
    'Валидацию ввода (email, даты, уникальность номера комнаты).',
    'Защиту целостности данных (нельзя удалить номер с активными бронированиями).',
  ];

  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Тестирование и Результаты
      </motion.h1>
      
      <div className="space-y-6">
        {/* Functional Testing */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-green-500"
        >
          <h3 className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Функциональное тестирование подтвердило:
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {testItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 5, scale: 1.02 }}
                className="flex items-start gap-2"
              >
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm shadow-md"
                >
                  ✓
                </motion.div>
                <p className="text-slate-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Effectiveness */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-6 rounded-2xl shadow-2xl text-white"
        >
          <h3 className="mb-4">Эффективность</h3>
          <div className="space-y-3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ x: 5 }}
              className="bg-white/10 p-4 rounded-xl backdrop-blur-sm"
            >
              <p className="mb-1"><strong>Производительность:</strong></p>
              <p>Время отклика &lt; 1 сек.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 }}
              whileHover={{ x: 5 }}
              className="bg-white/10 p-4 rounded-xl backdrop-blur-sm"
            >
              <p className="mb-1"><strong>Операционная польза:</strong></p>
              <p>Исключены ошибки овербукинга, ускорены отчетность и расчеты, повышены возможности CRM.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
