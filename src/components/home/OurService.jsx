import React from 'react';
import { motion } from 'framer-motion';
import Title48 from '../Common/Title48';
import Title20 from '../Common/Title20';
import DotIcon from '../Common/DotIcon';
import img1 from '../../assets/images/1.png';
import img2 from '../../assets/images/2.png';
import img3 from '../../assets/images/3.png';
import { list } from 'postcss';

const data = [
  {
    id: 1,
    title: 'Measure Your Space',
    description:
      'Accurate measurements are essential for determining the right amount of paint needed and ensuring an accurate quote. Follow our easy guide to measure your room’s dimensions.',
    list: [
      'Please provide the total square footage of the area in your home that you would like to have painted.'
    ],  
    dot: <DotIcon />,
    image: img1,
  },
  {
    id: 2,
    title: 'Customize Your Quote',
    description:
     "Once you have measured your space, it’s time to personalize your painting project with our flexible packages.  ",
   list: [
        'Basic Package: Priced per square foot for walls only, this package includes minimal wall preparation and is ideal for refreshing your interior while keeping costs down.',
        'Basic Plus Package: For homes with higher ceilings and the addition of trim and doors, this package provides a comprehensive painting solution for your entire interior, allowing for a more polished finish.',
      ],
    dot: <DotIcon />,
    image: img2,
  },
  {
    id: 3,
    title: 'Get Professional Installation',
    description:
     "With your space measured and your quote customized, it's time to enjoy professional installation",
      list: [
        'Expert Painters: Our skilled team of painters brings years of experience, ensuring meticulous application and attention to detail during every project.',
        'Efficient Process: We work efficiently to minimize disruption in your home while delivering outstanding results.',
        'Satisfaction Guarantee: We stand by our work, ensuring you are completely satisfied with the final look of your freshly painted walls, trim, and doors.',
      ],
    dot: <DotIcon />,
    image: img3,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 60, damping: 14 },
  },
};

const OurService = () => {
  return (
    <div id="service" className="section-padding-x pb-16 lg:pb-[150px] w-full">
      {/* Header */}
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <Title48>Our Services</Title48>
        <Title20 className="max-w-[1200px] text-center mt-4">
        At Insurance Painters, we offer a comprehensive range of interior painting services designed to transform your home into a stunning reflection of your style. Our team of skilled professionals is dedicated to providing high-quality workmanship and exceptional customer service
        </Title20>
      </motion.div>

      {/* Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {data.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            className={`${item.id === 1 ? 'h-[400px]' : ''} flex flex-col relative bg-white  p-4 rounded-xl shadow-md`}
          >
            {item.dot}
            <h1 className="text-[24px] lg:text-[32px] font-bold mt-4">{item.title}</h1>
          
            <Title20 className="max-w-[500px] mt-3">{item.description}</Title20>
           {item.list && (
  <ul className="space-y-2 mt-3">
    {item.list.map((listItem, index) => (
      <li key={index} className="text-[#767676] lg:text-[18px] leading-[25px] lg:leading-[30px] font-sans flex items-start gap-2">
  <span className="mt-2 md:mt-3 w-2 h-2 bg-primary rounded-full flex-shrink-0" />
  <span>{listItem}</span>
</li>
    ))}
  </ul>
)}

            <div className="absolute top-1/2 right-4 -translate-y-1/2">
              <img src={item.image} alt={item.title}  />

            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default OurService;
