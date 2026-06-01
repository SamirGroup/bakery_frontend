import { motion } from 'framer-motion';

const Loading = () => {
  return (
    <div className="fixed inset-0 bread-gradient flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          className="text-9xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: {
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            },
            scale: {
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          🥖
        </motion.div>
        <motion.p
          className="text-white text-2xl font-bold mt-8"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Non tayyorlanmoqda...
        </motion.p>
      </div>
    </div>
  );
};

export default Loading;
