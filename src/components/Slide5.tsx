import { motion } from 'motion/react';

export function Slide5() {
  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Проектирование: Сценарий работы
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-6 rounded-2xl shadow-2xl"
      >
        <h2 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
          Use Case: Регистрация нового бронирования
        </h2>
        
        <div className="space-y-4">
          {/* Step 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4"
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg"
            >
              1
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex-1 pt-2"
            >
              <p className="text-slate-800"><strong>Действие:</strong> Админ нажимает «Новое бронирование».</p>
            </motion.div>
          </motion.div>

          {/* Response 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 ml-8"
          >
            <motion.div 
              whileHover={{ scale: 1.15, rotate: 360 }}
              transition={{ type: "spring" }}
              className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center text-sm shadow-md"
            >
              ✓
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex-1 pt-1"
            >
              <p className="text-slate-700"><strong>Отклик системы:</strong> Открытие диалога, проверка свободных номеров на даты.</p>
            </motion.div>
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4"
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg"
            >
              2
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex-1 pt-2"
            >
              <p className="text-slate-800"><strong>Действие:</strong> Выбор номера и гостя.</p>
            </motion.div>
          </motion.div>

          {/* Response 2 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 ml-8"
          >
            <motion.div 
              whileHover={{ scale: 1.15, rotate: 360 }}
              transition={{ type: "spring" }}
              className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center text-sm shadow-md"
            >
              ✓
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex-1 pt-1"
            >
              <p className="text-slate-700"><strong>Отклик системы:</strong> Автоматический расчет стоимости.</p>
            </motion.div>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4"
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg"
            >
              3
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex-1 pt-2"
            >
              <p className="text-slate-800"><strong>Действие:</strong> Подтверждение.</p>
            </motion.div>
          </motion.div>

          {/* Response 3 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-4 ml-8"
          >
            <motion.div 
              whileHover={{ scale: 1.15, rotate: 360 }}
              transition={{ type: "spring" }}
              className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center text-sm shadow-md"
            >
              ✓
            </motion.div>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex-1 pt-1"
            >
              <p className="text-slate-700"><strong>Отклик системы:</strong> Создание брони, обновление статуса номера.</p>
            </motion.div>
          </motion.div>

          {/* Result */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: "spring" }}
            whileHover={{ scale: 1.02 }}
            className="mt-6 bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 p-4 rounded-xl text-white shadow-xl"
          >
            <p className="text-center">
              <strong>Результат: Исключен овербукинг.</strong>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
