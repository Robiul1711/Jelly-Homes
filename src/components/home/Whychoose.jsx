import React, { useState } from "react";
import Title20 from "../Common/Title20";
import Title48 from "../Common/Title48";
import whyChoose from "../../assets/images/whyChoose.png";
import absolute from "../../assets/images/absolute.png";
import VideoButton from "../Common/VideoButton";
import { motion } from "framer-motion";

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
    <iframe className="w-full h-full rounded-xl" src="https://www.youtube.com/embed/VsqZQWP2HBU?si=qSRyqevwZQfEynKy" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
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
            Lorem ipsum dolor sit amet consectetur. Nunc sed magna adipiscing non.
            Ipsum auctor amet maecenas auctor. Risus id ac lectus id sapien urna
            eu cras. Pharetra tempus nec a morbi. Fames sollicitudin aliquam
            elementum erat leo. Ipsum ut bibendum odio nec. Quam varius mauris
            massa pharetra velit. Enim arcu quis nisl platea integer. Tortor
            fermentum id consequat amet odio sodales morbi mi.
          </Title20>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          className="flex flex-col gap-10"
        >
          {[
            "Customize Your Quote",
            "Schedule Your Service",
            "Enjoy Hassle-Free Delivery",
          ].map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-center gap-5"
            >
              <button className="size-10 text-2xl font-medium bg-banner2 shadow-custom rounded-full inline-block">
                {index + 1}
              </button>
              <Title20 className="text-black !font-bold">
                {step}
              </Title20>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Whychoose;


