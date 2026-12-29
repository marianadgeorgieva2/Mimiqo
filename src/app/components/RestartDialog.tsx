import { motion, AnimatePresence } from 'motion/react';

interface RestartDialogProps {
  isOpen: boolean;
  onRestart: () => void;
  onCancel: () => void;
}

export default function RestartDialog({ isOpen, onRestart, onCancel }: RestartDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50" onClick={onCancel}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[20px] p-[24px] mx-[20px] max-w-[320px] w-full relative z-10"
          >
            <p className="font-bold text-[18px] text-black text-center mb-[24px]">
              Искате ли да рестартирате играта?
            </p>
            <div className="flex gap-[12px]">
              <button
                onClick={onCancel}
                className="flex-1 h-[48px] rounded-[40px] bg-white border border-[#f2f2f2] hover:bg-[#f9f9f9] active:scale-95 transition-all duration-150"
              >
                <p className="font-bold text-[16px] text-black">Отказ</p>
              </button>
              <button
                onClick={onRestart}
                className="flex-1 h-[48px] rounded-[40px] bg-[#32b8a5] hover:bg-[#2da594] active:scale-95 transition-all duration-150"
              >
                <p className="font-bold text-[16px] text-white">Рестарт</p>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
