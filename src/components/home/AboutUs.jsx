import React from "react";
import about1 from "../../assets/images/about1.png";
import about2 from "../../assets/images/about2.png";
import Title48 from "../Common/Title48";
import Title20 from "../Common/Title20";
import ButtonCustom from "../Common/ButtonCustom";
import absolute from "../../assets/images/absolute.png";
import {  motion } from "framer-motion";
import Modal from "../Common/Modal";
import CountUp from "react-countup";
const AboutUs = () => {
  return (
    <div id="about" className="section-padding-x flex py-10 lg:py-[150px] flex-col gap-20 lg:gap-0 md:flex-row md:items-center justify-between w-full">
      <div className="lg:w-1/2">
       <motion.div
  initial={{ x: -100, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: false, amount: 0.3 }}
  transition={{
    x: { type: "spring", stiffness: 60, delay: 0.2 },
    opacity: { duration: 1, ease: "easeIn", delay: 0.2 },
  }}
  className="flex items-center gap-1 lg:gap-3"
>
  <Title48>About Us</Title48>
  <img src={absolute} alt="decorative icon" className="lg:w-12 lg:h-12 size-8" />
</motion.div>
<motion.div
  initial={{ x: -100, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: false, amount: 0.3 }}
  transition={{
    x: { type: "spring", stiffness: 60, delay: 0.2 },
    opacity: { duration: 1, ease: "easeIn", delay: 0.4 },
  }}
>
  <Title20 className="max-w-[732px] w-full mb-9 mt-4">
    Lorem ipsum dolor sit amet consectetur. Nunc sed magna adipiscing non.
    Ipsum auctor amet maecenas auctor. Risus id ac lectus id sapien urna
    eu cras. Pharetra tempus nec a morbi. Fames sollicitudin aliquam
    elementum erat leo. Ipsum ut bibendum odio nec. Quam varius mauris
    massa pharetra velit. Enim arcu quis nisl platea integer. Tortor
    fermentum id consequat amet odio sodales morbi mi.
  </Title20>
</motion.div>

<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
>
  {/* <ButtonCustom>Get a Quote</ButtonCustom> */}
  <Modal />
</motion.div>

<motion.div
  initial={{ x: -100, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: true }}
  transition={{
    delay: 0.2,
    x: { type: "spring", stiffness: 60 },
    opacity: { duration: 0.6 },
    ease: "easeIn",
  }}
  className="max-w-4xl mx-auto flex mt-8 divide-x divide-[#F4E4C8]"
>
  <div className="flex items-center gap-4 sm:space-x-10">
    {/* Happy customer */}
    <div>
      <h2 className="sm:text-[40px] text-xl font-bold">
        <CountUp
          end={15000}
          duration={2}
          suffix="+"
          enableScrollSpy
          scrollSpyDelay={800}
          scrollSpyOnce
        />
      </h2>
      <p className="text-sm sm:text-base">Happy customer</p>
    </div>

    <span className="w-[2px] h-12 bg-[#F4E4C8] "></span>

    {/* Completed work */}
    <div>
      <h2 className="sm:text-[40px] text-xl font-bold">
        <CountUp
          end={1000}
          duration={2}
          suffix="+"
          enableScrollSpy
          scrollSpyDelay={800}
          scrollSpyOnce
        />
      </h2>
      <p className="text-sm sm:text-base">Completed work</p>
    </div>

    <span className="w-[2px] h-12 bg-[#F4E4C8] "></span>

    {/* Review */}
    <div>
      <h2 className="sm:text-[40px] text-xl font-bold">
        <CountUp
          end={10000}
          duration={2}
          suffix="+"
          enableScrollSpy
          scrollSpyDelay={800}
          scrollSpyOnce
        />
      </h2>
      <p className="text-sm sm:text-base">Review</p>
    </div>
  </div>
</motion.div>

      </div>
      <div className="lg:w-1/2 ">
        <div className="relative flex justify-end">
          <motion.img
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              delay: 0.2,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 1 },
              ease: "easeIn",
              duration: 1,
            }}
            src={about2}
            alt=""
            className="w-[60%] lg:w-[70%] "
          />
          <motion.img
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.2,
              y: { type: "spring", stiffness: 60 },
              opacity: { duration: 1 },
              ease: "easeIn",
              duration: 1,
            }}
            src={about1}
            alt=""
            className="absolute top-[30%] right-[40%] lg:right-[30%] w-[60%] lg:w-[70%]"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
