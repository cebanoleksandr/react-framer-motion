import { motion, type Variants } from "framer-motion";
import { useAppSelector } from "../storage/hooks";
import { useEffect, useState, type FC } from "react";
import Modal from "../components/Modal";

const containerVariants: Variants = {
  hidden: {
    x: '100vw',
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', mass: 0.4, stiffness: 120, when: "beforeChildren", damping: 8, staggerChildren: 0.4 }
  },
  exit: {
    x: '100vw',
    opacity: 0,
    transition: { ease: 'easeInOut' }
  }
};

const childVariants: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: { duration: 2 }
  }
};

const Order: FC = () => {
  const [isModalShown, setIsModalShown] = useState(false);

  const { item: pizza } = useAppSelector(state => state.pizza);

  useEffect(() => {
    if (location.pathname === '/order') {
      setTimeout(() => {
        setIsModalShown(true);
      }, 5000);
    }
  }, []);

  return (
    <motion.div
      className="container order"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h2>Thank you for your order :)</h2>

      <motion.p
        variants={childVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        You ordered a {pizza.base} pizza with:
      </motion.p>

      <motion.div
        variants={childVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        {pizza.toppings.map(topping => <div key={topping}>{topping}</div>)}
      </motion.div>

      <Modal isModalShown={isModalShown} setIsModalShown={setIsModalShown} />
    </motion.div>
  )
}

export default Order;
