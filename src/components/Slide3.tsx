import { motion } from 'motion/react';

export function Slide3() {
  const problems = [
    {
      problem: "Неэффективное CRM:",
      detail: " нет истории гостя.",
      solution: "Модуль гостей:",
      solutionDetail: " полная история, VIP-статусы (Standard, Silver, Gold, Platinum).",
    },
    {
      problem: "Риск овербукинга:",
      detail: " ручной контроль номеров.",
      solution: "Модуль бронирований:",
      solutionDetail: " проверка доступности в реальном времени.",
    },
    {
      problem: "Долгая ручная отчетность.",
      detail: "",
      solution: "Аналитическая панель:",
      solutionDetail: " автоматические отчеты по финансам и загрузке.",
    },
    {
      problem: "Требование к скорости работы.",
      detail: "",
      solution: "Desktop-приложение (WPF/.NET 9):",
      solutionDetail: " высокая отзывчивость на рабочем месте.",
    },
  ];

  return (
    <div className="h-full p-12 bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 overflow-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8"
      >
        Анализ требований (Проблемы & Решения)
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
              <th className="p-4 text-left">Проблемная область</th>
              <th className="p-4 text-left">Решение в системе</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {problems.map((item, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ 
                  backgroundColor: "rgba(239, 246, 255, 1)",
                  scale: 1.01,
                }}
                className="transition-colors"
              >
                <td className="p-4">
                  <motion.div
                    whileHover={{ x: 5 }}
                  >
                    <strong className="text-red-600">{item.problem}</strong>
                    <span className="text-slate-700">{item.detail}</span>
                  </motion.div>
                </td>
                <td className="p-4">
                  <motion.div
                    whileHover={{ x: 5 }}
                  >
                    <strong className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      {item.solution}
                    </strong>
                    <span className="text-slate-700">{item.solutionDetail}</span>
                  </motion.div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
