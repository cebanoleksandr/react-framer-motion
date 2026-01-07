import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../storage/hooks';
import { addTopping } from '../storage/pizzaSlice';
import { motion, type Variants } from 'framer-motion';
import type { FC } from 'react';

const containerVariants: Variants = {
  hidden: {
    x: '100vw',
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', delay: 0.5, stiffness: 120 }
  },
  exit: {
    x: '-100vw',
    transition: {
      ease: 'easeInOut'
    }
  },
};

const buttonVariants: Variants = {
  hover: {
    scale: 1.1,
    boxShadow: "0px 0px 8px rgb(255,255,255)", 
    textShadow: "0px 0px 8px rgb(255,255,255)",
    transition: {
      repeat: Infinity,
      repeatType: 'reverse',
      duration: 0.3
    },
  }
}

const Toppings: FC = () => {
  let toppings = ['mushrooms', 'peppers', 'onions', 'olives', 'extra cheese', 'tomatoes'];

  const { item: pizza } = useAppSelector(state => state.pizza);
  const dispatch = useAppDispatch();

  const onAddTopping = (topping: string) => {
    dispatch(addTopping(topping));
  };

  return (
    <motion.div 
      className="toppings container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h3>Step 2: Choose Toppings</h3>

      <ul>
        {toppings.map(topping => {
          let spanClass = pizza.toppings.includes(topping) ? 'active' : '';
          return (
            <motion.li 
              key={topping} 
              onClick={() => onAddTopping(topping)}
              whileHover={{ scale: 1.3, originX: 0, color: '#f8e112' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <span className={spanClass}>{ topping }</span>
            </motion.li>
          )
        })}
      </ul>

      <Link to="/order">
        <motion.button
          variants={buttonVariants}
          whileHover="hover"
          transition={{ type: 'spring', stiffness: 300 }}
        >
          Order
        </motion.button>
      </Link>

    </motion.div>
  )
}

export default Toppings;
