import logo from "@/assets/Images/logo.png";
import Title20 from "@/components/Common/Title20";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="section-padding-x py-8 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between w-full gap-8 md:gap-0">
          {/* Logo and Description */}
          <div className="md:max-w-[50%] lg:max-w-[40%]">
            <img src={logo} alt="Company Logo" className="h-10 w-auto mb-5" />
            <Title20 className="max-w-[512px]">
              Bank securely and conveniently from your mobile device & products
              and solutions can benefit your company.
            </Title20>
            <p className="font-medium md:text-lg text-secondary mt-6 md:mt-10 mb-3">
              Follow us
            </p>
            <div className="flex space-x-4 ">
              {[Facebook, Instagram, Linkedin, Youtube, Twitter].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="p-2 bg-primary text-white rounded-[12px] cursor-pointer hover:text-primary hover:bg-gray-200 transition-colors duration-300"
                    aria-label={`${Icon.name} social media link`}
                  >
                    <Icon className="size-5 md:size-6" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 xxs:grid-cols-3 gap-6 md:gap-8 lg:gap-12 mt-6 md:mt-0">
            {/* Quick Links */}
            <div>
              <h2 className="text-base md:text-lg font-semibold border-b text-white pb-2">
                Quick Links
              </h2>
              <ul className="mt-3 md:mt-4 space-y-3 md:space-y-4 text-sm md:text-base text-secondary">
                {["Home", "About Us", "Collection", "Quality"].map(
                  (item, index) => (
                    <li
                      key={index}
                      className="cursor-pointer transition hover:text-primary "
                    >
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-base md:text-lg text-white font-semibold border-b pb-2">
                Customer service
              </h2>
              <ul className="mt-3 md:mt-4 space-y-3 md:space-y-4 text-sm md:text-base text-secondary">
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <span>Shipping policy</span>
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <span>Shipping policy</span>
                </li>
              </ul>
            </div>
            {/* Contact Info */}
            <div>
              <h2 className="text-base md:text-lg text-white font-semibold border-b pb-2">
                Contact
              </h2>
              <ul className="mt-3 md:mt-4 space-y-3 md:space-y-4 text-sm md:text-base text-secondary">
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <Mail className="text-primary size-4 md:size-5" />
                  <span>abc12@gmail.com</span>
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <Phone className="text-primary size-4 md:size-5" />
                  <span>0173934****</span>
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary">
                  <span>
                    901 N Pitt Str., Suite 170 <br />
                    Alexandria, VA 22314, USA
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row pt-5 border-t justify-between w-full xxs:gap-8 gap-2 mt-5 sm:mt-10 md:gap-0">
          <Title20>Copyright © 2023 All rights reserved</Title20>
          <Title20>Teams & condition | privacy policy</Title20>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
