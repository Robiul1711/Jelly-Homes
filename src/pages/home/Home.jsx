import AboutUs from "@/components/home/AboutUs";
import Banner from "@/components/home/Banner";
import ClientReview from "@/components/home/ClientReview";
import OurService from "@/components/home/OurService";
import Personalized from "@/components/home/Personalized";
import Whychoose from "@/components/home/Whychoose";

const Home = () => {
  return <div className="  ">
    <Banner />
    <AboutUs />
    <Whychoose />
    <OurService />
    <ClientReview />
    <Personalized />
  </div>;
};

export default Home;
