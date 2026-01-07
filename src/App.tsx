import { useLocation, useOutlet } from "react-router-dom";
import MainLayout from './components/layout/MainLayout';
import { AnimatePresence, motion } from "framer-motion";
import { type FC } from "react";

const App: FC = () => {
  const location = useLocation();
  const element = useOutlet();

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        {element && (
          <motion.div
            key={location.pathname}
            className="w-full"
          >
            {element}
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}

export default App;