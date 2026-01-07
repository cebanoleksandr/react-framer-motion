import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import type { FC } from 'react';
import Loader from '../components/UI/Loader';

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

const containerVariants: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      delay: 1.5, 
      duration: 1.5
    }
  },
  exit: {
    x: '-100vw',
    transition: {
      ease: 'easeInOut'
    }
  },
}

const Home: FC = () => {
  return (
    <motion.div 
      className="home container"
      variants={containerVariants}
      animate="visible"
      initial="hidden"
      exit="exit"
    >
      <h2>
        Welcome to Pizza Joint
      </h2>

      <Link to="/base">
        <motion.button
          variants={buttonVariants}
          whileHover="hover"
        >
          Create Your Pizza
        </motion.button>
      </Link>

      <Loader />
    </motion.div>
  )
}

export default Home;
