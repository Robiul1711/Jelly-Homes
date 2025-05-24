import React, { useRef, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import ButtonCustom from './ButtonCustom';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_sulyd1r',       
      'template_a8nb66s',      
      form.current,         
      'kl94SiDjjE3sD1t3Z'   
    ).then(
      (response) => {
        console.log('SUCCESS!', response.status, response.text);
        toast.success('Quote request submitted successfully!');
        form.current.reset();
        setIsOpen(false); 
      },
      (err) => {
        console.error('FAILED...', err);
        toast.error('Failed to send quote request. Please try again later.');
      }
    );
  };
  return (
    <div>
  
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger>
          <ButtonCustom>Get a Quote</ButtonCustom>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <div className="flex items-center justify-center px-4">
                <div className="bg-white max-w-3xl w-full sm:py-4">
                  <h1 className="text-3xl font-bold text-gray-800 sm:mb-6 text-center">Get a Quote</h1>
                  <p className="text-gray-600 sm:text-center mb-5 sm:mb-10">
                    Fill in the details below and we'll get back to you with a custom quote tailored to your needs.
                  </p>

                       <form ref={form} onSubmit={sendEmail} className="space-y-2 sm:space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className=' flex flex-col gap-2 items-start '>
                        <label className="block text-sm font-medium text-gray-700 sm:mb-1">Full Name</label>
                        <input
                          type="text"
                          name='name'
                          required
                          placeholder="Enter your name"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div className=' flex flex-col gap-2 items-start '>
                        <label className="block text-sm font-medium text-gray-700 sm:mb-1">Email Address</label>
                        <input
                          type="email"
                          name='email'
                          required
                          placeholder="you@example.com"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      
                      
                    </div>
                    <div className='pt-4 flex flex-col gap-2 items-start ' >
                        <label className="block text-sm font-medium text-gray-700 sm:mb-1">Phone Number</label>
                        <input
                          type="tel"
                          name='phone'
                          placeholder="+1 (123) 456-7890"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    <div className='pt-4 flex flex-col gap-2 items-start '>
                        <label className="block text-sm font-medium text-gray-700 sm:mb-1">Total square foot of rooms requiring paint</label>
                        <input
                          type="text"
                          name='total-square-foot-of-rooms-requiring-paint'
                          placeholder="Total square foot of rooms requiring paint
"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    <div className='pt-4 flex flex-col gap-2 items-start '>
                      <label className="block text-sm font-medium text-gray-700 sm:mb-1">Project Description</label>
                      <textarea
                        name='description'
                        rows="5"
                        placeholder="Tell us about your project..."
                        className="w-full border border-gray-300 rounded-md px-4 py-2 resize-none focus:ring-2 focus:ring-primary focus:outline-none"
                      ></textarea>
                    </div>

                    <div className="pt-4 text-center">
                      <ButtonCustom className="w-full text-center">
                        Submit Quote Request
                      </ButtonCustom>
                    </div>
                  </form>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Modal;