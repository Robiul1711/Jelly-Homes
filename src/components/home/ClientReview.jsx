import React, { useRef, useEffect, useState } from 'react';
import clientBanner from '../../assets/images/clientBanner.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
import { FaStar } from 'react-icons/fa';
import client from '../../assets/images/client.png';
import Title20 from '../Common/Title20';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { motion } from 'framer-motion';

const clientReviews = [
  {
    name: 'Daisy Welch',
    title: 'Chief Branding Producer',
    image: client,
    rating: 5,
    review: 'Iusto quia perspiciatis inventore tempora...',
  },
  {
    name: 'John Doe',
    title: 'Marketing Director',
    image: client,
    rating: 5,
    review: 'Iusto quia perspiciatis inventore tempora...',
  },
  {
    name: 'Anna Smith',
    title: 'Creative Lead',
    image: client,
    rating: 5,
    review: 'Iusto quia perspiciatis inventore tempora...',
  },
];

const ClientReview = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (!swiperInstance) return;

    const updateButtonState = () => {
      setIsBeginning(swiperInstance.isBeginning);
      setIsEnd(swiperInstance.isEnd);
    };

    swiperInstance.on('slideChange', updateButtonState);
    updateButtonState();

    return () => {
      swiperInstance.off('slideChange', updateButtonState);
    };
  }, [swiperInstance]);

  return (
    <div
      id="client"
      className="w-full h-[550px] sm:h-[700px] xlg:h-[800px] flex items-center justify-center bg-cover bg-center bg-no-repeat section-padding-x mb-10 lg:mb-[140px]"
      style={{ backgroundImage: `url(${clientBanner})` }}
    >
      <div className="w-full relative pb-14 ">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
            setSwiperInstance(swiper);
          }}
          onSwiper={setSwiperInstance}
          slidesPerView={1}
          className="max-w-6xl mx-auto"
        >
          {clientReviews.map((client, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="flex flex-col md:flex-row gap-5 lg:gap-8 items-center"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  className="object-cover rounded-[30px] h-[250px] md:h-auto "
                />
                <div className="text-white max-w-3xl">
                  <h2 className="text-[24px] lg:text-[48px] font-bold text-black mb-3 lg:mb-6">
                    Client review
                  </h2>
                  <h3 className="text-3xl font-bold">{client.name}</h3>
                  <p className="text-sm text-[#EAEAEA] mt-2 mb-2">{client.title}</p>
                  <div className="flex gap-1 text-white mb-4">
                    {[...Array(client.rating)].map((_, i) => (
                      <FaStar key={i} className="text-white text-sm" />
                    ))}
                  </div>
                  <Title20 className="!text-[#EAEAEA] !leading-[200%]">{client.review}</Title20>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <div className="absolute bottom-0 right-0  flex gap-4 z-10">
          <button
            ref={prevRef}
            disabled={isBeginning}
            className={`py-3 px-3 rounded-sm transition ${
              isBeginning
                ? 'bg-gray-400 text-black cursor-not-allowed'
                : 'bg-[#003C40] text-white'
            }`}
          >
            <IoIosArrowBack />
          </button>
          <button
            ref={nextRef}
            disabled={isEnd}
            className={`py-3 px-3 rounded-sm transition ${
              isEnd
                ? 'bg-gray-400 text-black cursor-not-allowed'
                : 'bg-[#003C40] text-white'
            }`}
          >
            <IoIosArrowForward />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientReview;
