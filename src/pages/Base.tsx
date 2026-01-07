import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../storage/hooks';
import { setBase } from '../storage/pizzaSlice';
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

const nextVariants: Variants = {
  hidden: {
    x: '-100vw'
  },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 120 }
  },
  exit: {
    x: '-100vw',
    transition: { ease: 'easeInOut' }
  }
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
    }
  }
}

const Base: FC = () => {
  const bases = ['Classic', 'Thin & Crispy', 'Thick Crust'];

  const { item: pizza } = useAppSelector(state => state.pizza);
  const dispatch = useAppDispatch();

  const addBase = (base: string) => {
    dispatch(setBase(base));
  };

  return (
    <motion.div 
      className="base container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h3>Step 1: Choose Your Base</h3>

      <ul>
        {bases.map(base => {
          let spanClass = pizza.base === base ? 'active' : '';
          return (
            <motion.li 
              key={base} 
              onClick={() => addBase(base)}
              whileHover={{ scale: 1.1, originX: 0, color: '#f8e112' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <span className={spanClass}>{ base }</span>
            </motion.li>
          )
        })}
      </ul>

      {pizza.base && (
        <motion.div 
          className="next"
          variants={nextVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <Link to="/toppings">
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Next
            </motion.button>
          </Link>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Base;
