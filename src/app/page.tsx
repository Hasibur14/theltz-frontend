import WhoWeAre from "@/components/AboutUs/WhoWeAre";
import ContactUs from "@/components/ContactUs/ContactUs";
import HeroSection from "@/components/Hero/Hero";
import Products from "@/components/Home/Products";
import { AboutData } from "@/types/aboutDataTypes";
import { ContactData } from "@/types/contactDataTypes";
import { apiClient } from "@/utils/apiClient";


interface ApiResponseAbout {
  success: boolean;
  message: string;
  data: AboutData[];
}

interface ApiResponseContact {
  success: boolean;
  message: string;
  data: ContactData[];
}

const Home = async () => {
  const responseHero = (await apiClient("/api/hero"));

  // About us data fetch
  const responseAbout = (await apiClient("/api/about")) as ApiResponseAbout;
  const aboutInfo = responseAbout.data[0];

  // Contact us
  const responseContact = (await apiClient(
    "/api/contact"
  )) as ApiResponseContact;
  const contactInfo = responseContact.data[0];

  return (
    <div>
      <HeroSection heroData={responseHero} />
      <Products />
      <WhoWeAre aboutInfo={aboutInfo} />
      <ContactUs contactInfo={contactInfo} />
    </div>
  );
};

export default Home;
