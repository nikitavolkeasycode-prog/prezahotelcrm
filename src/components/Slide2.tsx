import { motion } from 'motion/react';

export function Slide2() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: "spring", stiffness: 100 }
    },
  };

  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Введение
      </motion.h1>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div 
          variants={itemVariants}
          whileHover={{ scale: 1.02, x: 10 }}
          className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500 hover:shadow-2xl transition-shadow"
        >
          <h3 className="text-red-700 mb-2">Актуальность</h3>
          <p className="text-slate-700">
            Рутинные операции администратора гостиницы (бронирование, расчеты, отчетность) 
            без автоматизации ведут к ошибкам, потерям времени и снижению качества сервиса.
          </p>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover={{ scale: 1.02, x: 10 }}
          className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-500 hover:shadow-2xl transition-shadow"
        >
          <h3 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">Цель проекта</h3>
          <p className="text-slate-700">
            Разработка desktop-приложения для комплексной автоматизации рабочих процессов 
            администратора: управление бронированиями, гостями (CRM), номерным фондом и аналитикой.
          </p>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover={{ scale: 1.02, x: 10 }}
          className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500 hover:shadow-2xl transition-shadow"
        >
          <h3 className="text-green-700 mb-3">Задачи</h3>
          <ol className="list-decimal list-inside space-y-2 text-slate-700">
            <motion.li whileHover={{ x: 5 }}>Проанализировать процессы и сформулировать требования.</motion.li>
            <motion.li whileHover={{ x: 5 }}>Спроектировать архитектуру и базу данных.</motion.li>
            <motion.li whileHover={{ x: 5 }}>Реализовать приложение на .NET 9 / WPF.</motion.li>
            <motion.li whileHover={{ x: 5 }}>Протестировать и оценить эффективность.</motion.li>
          </ol>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-6 rounded-xl shadow-2xl text-white"
        >
          <h3 className="mb-2">Ожидаемый результат</h3>
          <p>
            Стабильное, интуитивно понятное приложение, повышающее операционную эффективность 
            и уровень сервиса.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
