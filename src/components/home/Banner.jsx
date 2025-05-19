import React from 'react';
import { motion } from 'framer-motion';
import bannerLayer from "@/assets/images/banner.png";
import ButtonCustom from '../Common/ButtonCustom';
import Modal from '../Common/Modal';

const Banner = () => {
  return (
    <div id="home" className='relative overflow-hidden xl:h-screen'>
      {/* Background image with blur effect */}
      <div className='relative w-full h-[450px] sm:h-[600px] lg:h-[800px] xl:h-[1070px]'>
        <div className='absolute inset-0 bg-black/40 backdrop-blur-sm xl:backdrop-blur-none z-10'></div>
        <img 
          src={bannerLayer} 
          alt="Tutoring banner" 
          className='w-full h-full object-cover'
        />
      </div>

      {/* Content */}
      <div className='absolute section-padding-x md:px-0 top-[60%] sm:top-1/2 w-full md:max-w-[1320px] left-1/2 text-center transform -translate-x-1/2 -translate-y-1/2 z-20'>
      <motion.p initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} className='text-[24px] text-sm sm:text-xl  md:text-[24px] leading-[150%] text-white'> Color Your World  <span className=''>with Convenience Subscribe </span>for a Fresh Perspective!</motion.p>
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className='text-[24px] sm:text-[32px] md:text-[40px] xmd:text-[48px] lg:text-[60px] xlg:text-[70px] font-bold font-lexend leading-[150%] text-white'
        >
         Elevate Your <span className='text-primary'>Space with Premium </span>Flooring
        
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className='my-5 text-white text-sm md:text-base max-w-[785px] mx-auto'
        >
          High-quality, stylish flooring solutions tailored to your needs. Get an instant quote today!
        </motion.p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
         <Modal />
        </motion.div>
      </div>

      <div className='absolute w-full h-[50px] bg-banner backdrop-blur-sm bottom-0'></div>
    </div>
  );
};

export default Banner;
