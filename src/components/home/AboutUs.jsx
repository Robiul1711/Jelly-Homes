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
    <div id="about" className="section-padding-x flex py-10 lg:py-[150px] flex-col gap-20 lg:gap-0 md:flex-row   justify-between w-full">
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
  // viewport={{ once: false, amount: 0.3 }}
  transition={{
    x: { type: "spring", stiffness: 60, delay: 0.2 },
    opacity: { duration: 1, ease: "easeIn", delay: 0.4 },
  }}
>
  <Title20 className="max-w-[732px] w-full mb-9 mt-4">
  Welcome to Insurance Painters, your premier subscription-based interior home painting service. At Insurance Painters, we believe that a beautifully painted home is the foundation of a warm and inviting atmosphere. Our mission is to transform your living spaces with high-quality, professional painting services tailored to your unique style and preferences.
  <br /><br />
  Founded by a team of passionate professionals, we understand the importance of maintaining a fresh and vibrant home environment. Our subscription model allows you to enjoy the benefits of regular updates and touch-ups without the hassle of scheduling each time. With flexible plans to suit any lifestyle, we ensure your home looks its best all year round.
  <br /><br />
  What sets us apart is our commitment to exceptional customer service and meticulous attention to detail. From the moment you sign up, our dedicated team works closely with you to understand your vision and bring it to life. We use only top-grade materials and eco-friendly paints, ensuring a beautiful finish that is safe for your family and the environment.
  <br /><br />Join the Insurance Painters family today and let us help you create a home that reflects your personality and style. Experience the convenience of effortless interior painting and enjoy a space that you’ll love coming home to.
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
      <div className="lg:w-1/2 mt-20 ">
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
            className="absolute top-[30%] right-[40%] lg:right-[20%] w-[60%] lg:w-[70%]"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
