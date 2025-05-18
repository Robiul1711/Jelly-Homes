import React from 'react'
import Title48 from '../Common/Title48'
import ButtonCustom from '../Common/ButtonCustom'
import { motion } from 'framer-motion'
import Modal from '../Common/Modal'

const Personalized = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  const buttonVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.4,
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.98
    }
  }

  return (
    <motion.div 
      id='contact' 
      className='section-padding-x pb-10 lg:pb-[140px] flex flex-col items-center justify-center'
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants}>
        <Title48 className='!text-center max-w-[1212px] mb-6 lg:mb-14'>
          Get a personalized quote today and take the first step toward a beautiful home.
        </Title48>
      </motion.div>
      
      <motion.div
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
      >
        {/* <ButtonCustom>Start Your Quote</ButtonCustom> */}
        <Modal  />  
      </motion.div>
    </motion.div>
  )
}

export default Personalized