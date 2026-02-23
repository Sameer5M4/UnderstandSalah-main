import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { theme } from "../utils/theme";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
        >
          <AlertCircle className="mx-auto mb-6 h-24 w-24 text-red-500" />
        </motion.div>
        <h1 className="text-8xl font-extrabold text-gray-800 dark:text-white tracking-tighter mb-2">
          404
        </h1>
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Page Not Found</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Oops! The page you are looking for seems to have taken a wrong turn.
        </p>
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
            style={{ background: theme.primary }}
          >
            Go Back Home
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}