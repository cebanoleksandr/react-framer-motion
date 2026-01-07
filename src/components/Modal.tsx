import { motion, AnimatePresence } from "framer-motion";
import type { FC } from "react";
import { Link } from "react-router-dom";

interface IProps {
  isModalShown: boolean;
  setIsModalShown: (value: boolean) => void;
}

const backdrop = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
}

const modal = {
  hidden: {
    y: '-100vh',
    opacity: 0,
  },
  visible: {
    y: '200px',
    opacity: 1,
    transition: { delay: 0.5 }
  },
}

const Modal: FC<IProps> = ({ isModalShown, setIsModalShown }) => {
  return (
    <AnimatePresence mode="wait">
      { isModalShown && (
        <motion.div
          className="backdrop"
          variants={backdrop}
          animate="visible"
          initial="hidden"
          exit="hidden"
          onClick={() => setIsModalShown(false)}
        >
          <motion.div
            className="modal"
            variants={modal}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <p>Want to make another pizza?</p>
            <Link to='/'>
              <button onClick={() => setIsModalShown(false)}>Start Again</button>
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Modal;
