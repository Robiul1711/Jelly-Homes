import React, { useState } from "react";
import Title20 from "../Common/Title20";
import Title48 from "../Common/Title48";
import whyChoose from "../../assets/images/whyChoose.png";
import absolute from "../../assets/images/absolute.png";
import VideoButton from "../Common/VideoButton";
import { motion } from "framer-motion";
import video from "../../assets/video/video.mp4";
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 60 } },
};

const Whychoose = () => {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <div
      id="work"
      className="section-padding-x gap-10 lg:gap-20 flex py-20 lg:py-[150px] flex-col md:flex-row md:items-center lg:justify-between w-full"
    >
      {/* Left Image and Video Button */}
 <motion.div
  initial={{ x: -100, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ type: "spring", stiffness: 60, delay: 0.2 }}
  className="w-full md:w-1/2 relative aspect-video"
>
  {playVideo ? (
   <video src={video} controls className="w-full h-full object-cover rounded-xl cursor-pointer"></video>
  ) : (
    <>
      <img src={whyChoose} alt="Why Choose Us" className="w-full h-full object-cover rounded-xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <VideoButton onClick={() => setPlayVideo(true)} />
      </div>
    </>
  )}
</motion.div>


      {/* Right Content */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full md:w-1/2"
      >
        {/* Title */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-4 mb-4"
        >
          <Title48>Why Choose Us</Title48>
          <img src={absolute} alt="Decorative Icon" className="w-12 h-12" />
        </motion.div>

        {/* Paragraph */}
        <motion.div variants={itemVariants}>
          <Title20 className="max-w-[732px] w-full mb-9 mt-4">
            At Insurance Painters we know that choosing the right painting service is crucial for achieving your dream interior. Here’s why we stand out from the rest:
          </Title20>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          className="flex flex-col gap-5"
        >
          {[
            "Subscription Flexibility: Our unique subscription-based model allows you to enjoy regular touch-ups and transformations at your convenience. Say goodbye to the stress of scheduling; we take care of your home’s painting needs on your timeline.",
            "Quality Craftsmanship: Our skilled and experienced painters are committed to delivering exceptional results. We use premium materials and the latest techniques to ensure a flawless finish, enhancing the beauty and value of your home.",
            "Personalized Service: We believe in a tailored approach. Our team works closely with you to understand your vision and preferences, ensuring that every project reflects your style and personality.",
            "Eco-Friendly Practices: We care about the environment as much as we care about your home. Our use of eco-friendly paints and sustainable practices means you can enjoy a beautiful space while keeping your family and the planet safe.",
            "Transparent Pricing: With clear and competitive pricing, there are no hidden fees or surprises. You’ll receive a detailed estimate upfront, so you know exactly what to expect.",
            "Satisfaction Guarantee: Your satisfaction is our top priority. We stand behind our work and are committed to making things right if you’re not completely happy with the results.Choose Insurance Painters for your interior painting needs and experience the difference that passion, quality, and personalized service can make. Transform your home with us today!",
          ].map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-start gap-3"
            >
              <button className="size-6 sm:size-8  sm:text-xl font-medium bg-banner2 shadow-custom rounded-full inline-block">
                {index + 1}
              </button>
              <p className="text-black flex-1 text-sm md:text-base font-medium">
                {step} 
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Whychoose;


