import { motion } from 'motion/react';

export function Slide1() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
               backgroundSize: '40px 40px'
             }}
        />
      </div>

      <div className="text-center space-y-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2 text-indigo-200"
        >
          <p>Министерство образования Новосибирской области</p>
          <p>ГБПОУ НСО «Новосибирский колледж электроники и вычислительной техники»</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="py-8 space-y-4"
        >
          <h1 className="text-white">Курсовой проект</h1>
          <p className="text-indigo-200">по дисциплине: «Разработка программных модулей»</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white p-8 rounded-2xl shadow-2xl"
        >
          <h2>Разработка приложения автоматизации рабочего места администратора гостиницы</h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-2 text-purple-200"
          >
            «Hotel CRM System»
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="pt-6 space-y-2 text-indigo-100"
        >
          <p><strong>Специальность:</strong> 09.02.07 «Информационные системы и программирование»</p>
          <p><strong>Исполнитель:</strong> Волков Н.М., группа 9ИС-345</p>
          <p><strong>Руководитель:</strong> Конюхова А.А.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="pt-4 text-indigo-300"
        >
          <p>Новосибирск, 2025</p>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 right-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
    </div>
  );
}
