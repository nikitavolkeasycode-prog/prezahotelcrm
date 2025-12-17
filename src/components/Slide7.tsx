import { motion } from 'motion/react';

export function Slide7() {
  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Реализация: База данных и Тестовые данные
      </motion.h1>
      
      <div className="space-y-6">
        {/* Data Model */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-indigo-500"
        >
          <h3 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Модель данных (Entity Framework Core 9)
          </h3>
          
          <div className="flex items-center justify-center gap-4 mb-4 flex-wrap">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-gradient-to-br from-blue-100 to-blue-200 px-6 py-3 rounded-xl border-2 border-blue-500 shadow-lg"
            >
              <strong className="text-blue-800">Guest</strong>
              <p className="text-sm text-blue-600">(Гость)</p>
            </motion.div>
            
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-indigo-500 text-2xl"
            >
              →
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="bg-gradient-to-br from-green-100 to-green-200 px-6 py-3 rounded-xl border-2 border-green-500 shadow-lg"
            >
              <strong className="text-green-800">Booking</strong>
              <p className="text-sm text-green-600">(Бронирование)</p>
            </motion.div>
            
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              className="text-indigo-500 text-2xl"
            >
              →
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-gradient-to-br from-purple-100 to-purple-200 px-6 py-3 rounded-xl border-2 border-purple-500 shadow-lg"
            >
              <strong className="text-purple-800">Room</strong>
              <p className="text-sm text-purple-600">(Номер)</p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 rounded-xl"
          >
            <p className="text-slate-700 mb-2"><strong>Дополнительные сущности:</strong></p>
            <div className="flex gap-4 flex-wrap">
              <motion.span 
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-3 py-1 bg-gradient-to-r from-orange-100 to-orange-200 text-orange-700 rounded-lg shadow-md cursor-pointer"
              >
                Promotion (Акция)
              </motion.span>
              <motion.span 
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-3 py-1 bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700 rounded-lg shadow-md cursor-pointer"
              >
                BonusTransaction (Бонусы)
              </motion.span>
            </div>
          </motion.div>
        </motion.div>

        {/* Testing */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 p-6 rounded-2xl shadow-2xl text-white"
        >
          <h3 className="mb-3">Тестирование</h3>
          <p>
            Создан консольный сидер <code className="bg-white/20 px-2 py-1 rounded">HotelCRMSeeder</code> для 
            генерации реалистичных тестовых данных (гости, номера, брони, транзакции), что позволяет 
            проверить работу в условиях, близких к реальным.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
