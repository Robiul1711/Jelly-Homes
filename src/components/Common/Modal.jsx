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
      'service_sulyd1r',        // Your EmailJS service ID
      'template_a8nb66s',       // Your template ID
      form.current,             // The form reference
      'kl94SiDjjE3sD1t3Z'       // Your public API key
    ).then(
      (response) => {
        console.log('SUCCESS!', response.status, response.text);
        toast.success('Quote request submitted successfully!');
        form.current.reset();
        setIsOpen(false); // Close the dialog on success
      },
      (err) => {
        console.error('FAILED...', err);
        toast.error('Failed to send quote request. Please try again later.');
      }
    );
  };

  return (
    <div>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger>
          <ButtonCustom>Get a Quote</ButtonCustom>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <div className="flex items-center justify-center px-4">
                <div className="bg-white max-w-3xl w-full py-4">
                  <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Get a Quote</h1>
                  <p className="text-gray-600 text-center mb-10">
                    Fill in the details below and we'll get back to you with a custom quote tailored to your needs.
                  </p>

                       <form ref={form} onSubmit={sendEmail} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                          type="text"
                          name='name'
                          required
                          placeholder="Enter your name"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                          type="email"
                          name='email'
                          required
                          placeholder="you@example.com"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          name='phone'
                          placeholder="+1 (123) 456-7890"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company (Optional)</label>
                        <input
                          type="text"
                          name='company'
                          placeholder="Your company name"
                          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Project Description</label>
                      <textarea
                        name='description'
                        rows="5"
                        placeholder="Tell us about your project..."
                        className="w-full border border-gray-300 rounded-md px-4 py-2 resize-none focus:ring-2 focus:ring-primary focus:outline-none"
                      ></textarea>
                    </div>

                    <div className="pt-4">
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