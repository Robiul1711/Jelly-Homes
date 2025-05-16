import React from 'react'
import Title20 from '../Common/Title20'
import Title48 from '../Common/Title48'
import whyChoose from '../../assets/images/whyChoose.png'
import absolute from '../../assets/images/absolute.png'
import VideoButton from '../Common/VideoButton'



const Whychoose = () => {
  return (
    <div id='work' className='section-padding-x gap-20 flex py-[150px] flex-col md:flex-row md:items-center justify-between w-full'>
    
      <div className='w-1/2 relative'>
        <img src={whyChoose} alt="" />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
  <VideoButton />
        </div>
      </div>
        <div className='w-1/2'>
      <div className='flex'>
      <Title48>Why Choose Us</Title48>
      <img src={absolute} alt="" className='w-12 h-12'/>
      </div>
      <Title20 className='max-w-[732px] w-full mb-9 mt-4'>Lorem ipsum dolor sit amet consectetur. Nunc sed magna adipiscing non. Ipsum auctor amet maecenas auctor. Risus id ac lectus id sapien urna eu cras. Pharetra tempus nec a morbi. Fames sollicitudin aliquam elementum erat leo. Ipsum ut bibendum odio nec. Quam varius mauris massa pharetra velit. Enim arcu quis nisl platea integer. Tortor fermentum id consequat amet odio sodales morbi mi.</Title20>
     <div className='flex flex-col gap-10'>
      <div className='flex items-center gap-5'>
        <button className='size-10 text-2xl font-medium bg-banner2 shadow-custom rounded-full inline-block'>1</button>
        <Title20 className='text-black !font-bold'>Customize Your Quote</Title20>
      </div>
      <div className='flex items-center gap-5'>
        <button className='size-10 text-2xl font-medium bg-banner2 shadow-custom rounded-full inline-block'>1</button>
        <Title20 className='text-black !font-bold'>Customize Your Quote</Title20>
      </div>
      <div className='flex items-center gap-5'>
        <button className='size-10 text-2xl font-medium bg-banner2 shadow-custom rounded-full inline-block'>1</button>
        <Title20 className='text-black !font-bold'>Customize Your Quote</Title20>
      </div>

     </div>
      </div>
    </div>
  )
}

export default Whychoose
