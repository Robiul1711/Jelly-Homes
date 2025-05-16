import React from 'react'
import Title48 from '../Common/Title48'
import Title20 from '../Common/Title20'
import DotIcon from '../Common/DotIcon'
import img1 from '../../assets/images/1.png'
import img2 from '../../assets/images/2.png'
import img3 from '../../assets/images/3.png'
const data =[
  {
    id:1,
    title:'Measure Your Space',
    description:'Lorem ipsum dolor sit amet consectetur. Aliquam viverra libero egestas fusce quisque. Egestas nunc vitae lobortis neque semper tellus vulputate in a. Et placerat sed quisque metus nunc dui magna sit pretium. Quis eu netus non sagittis augue.',
    dot:<DotIcon />,
    image:img1
  },
  {
    id:2,
    title:'Customize Your Quote',
    description:'Lorem ipsum dolor sit amet consectetur. Aliquam viverra libero egestas fusce quisque. Egestas nunc vitae lobortis neque semper tellus vulputate in a. Et placerat sed quisque metus nunc dui magna sit pretium. Quis eu netus non sagittis augue.',
    dot:<DotIcon />,
    image:img2
  },
  {
    id:3,
    title:'Get Professional Installation',
    description:'Lorem ipsum dolor sit amet consectetur. Aliquam viverra libero egestas fusce quisque. Egestas nunc vitae lobortis neque semper tellus vulputate in a. Et placerat sed quisque metus nunc dui magna sit pretium. Quis eu netus non sagittis augue.',
    dot:<DotIcon />,
    image:img3
  },
]
const OurService = () => {
  return (
    <div id='service' className='section-padding-x  pb-[150px]  w-full'>
        <div className='flex flex-col items-center'>
      <Title48>Our Services</Title48>
      <Title20 className='max-w-[1200px]'>Lorem ipsum dolor sit amet consectetur. Nunc sed magna adipiscing non. Ipsum auctor amet maecenas auctor. Risus id ac lectus id sapien urna eu cras. Pharetra tempus nec a morbi. Fames sollicitudin aliquam elementum erat leo. Ipsum ut bibendum odio nec. </Title20>

        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-10 mt-16'>
          {
            data.map(item=>(
              <div key={item.id} className='flex flex-col relative '>
                  {item.dot}
                  <h1 className='text-[32px] font-bold'>{item.title}</h1>
                  <Title20 className='max-w-[500px] mt-3'>{item.description}</Title20>
              <div className='absolute top-1/2 right-0 -translate-x-1/2 -translate-y-1/2'>
                <img src={item.image} alt="" />
              </div>
              </div>
            ))
          }
 

        </div>
    </div>
  )
}

export default OurService
