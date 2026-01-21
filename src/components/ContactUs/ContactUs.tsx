"use client";

import { ContactData } from "@/types/contactDataTypes";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import Container from "../Container/Container";
import EnquiryUs from "./EnquiryUs";

interface ContactUsProps {
  contactInfo?: ContactData;
}

const ContactUs = ({ contactInfo }: ContactUsProps) => {
 
  const {
    customerSupportNo,
    email,
    address,
    googleMapsLink,
    socialLinks
  } = contactInfo || {};

  // Provide default values for socialLinks
  const {
    facebook = "",
    instagram = "",
    tiktok = "",
    linkedin = "",
    twitter = "",
    youtube = "",
  } = socialLinks || {};

  // Filter social links
  const socialLinksArray = [
    {
      icon: FaFacebookF,
      href: facebook,
      color: "#1877F2",
      label: "Facebook",
    },
    {
      icon: FaInstagram,
      href: instagram,
      color: "#E1306C",
      label: "Instagram",
    },
    {
      icon: FaTiktok,
      href: tiktok,
      color: "#000000",
      label: "TikTok",
    },
    {
      icon: FaLinkedinIn,
      href: linkedin,
      color: "#0A66C2",
      label: "LinkedIn",
    },
    {
      icon: FaX,
      href: twitter,
      color: "#000000",
      label: "X",
    },
    {
      icon: FaYoutube,
      href: youtube,
      color: "#FF0000",
      label: "YouTube",
    },
  ].filter((social) => social.href && social.href.trim() !== "");

  return (
    <div className="pb-10">
      <Container>
        <div className="bg-white overflow-hidden">
          {/* Header */}
          <div className=" text-gray-800 py-16 px-8 text-center space-y-10">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
              data-aos="zoom-in"
            >
              Get in touch with us
            </h1>
            <p
              className="text-lg md:text-xl opacity-95 font-medium"
              data-aos="fade-up"
              data-aos-anchor-placement="bottom-bottom"
            >
              Let Us know how we can help.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 pb-16 animate-fadeIn">
            {/* Form Section */}
            <div className="space-y-6 col-span-3" data-aos="zoom-in">
              <h2 className="text-xl md:text-3xl font-bold text-gray-800 mb-8">
                Send us an email
              </h2>
              <EnquiryUs />
            </div>

            {/* Contact Info Section */}
            <div
              className="bg-stone-50 rounded-xl p-8 md:p-10 space-y-8 lg:col-span-2 w-full"
              data-aos="fade-left"
            >
              <h2 className="text-xl md:text-3xl font-bold text-gray-800 mb-8">
                Contact Information
              </h2>

              {/* If no contactInfo, show a message or load data client-side */}
              {!contactInfo ? (
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Contact information is being loaded...
                  </p>
                  {/* Optionally, you could fetch data client-side here */}
                  {/* Or show skeleton loader */}
                  <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Customer Support */}
                  <div className="space-y-3 animate-slideIn">
                    <h3 className="text-xl font-semibold text-gray-800">
                      Customer Support
                    </h3>
                    {customerSupportNo ? (
                      <a
                        href={`tel:${customerSupportNo}`}
                        className="text-primary hover:text-primary-dark font-medium text-lg transition-colors duration-200 inline-flex items-center gap-2 group"
                      >
                        <span>{customerSupportNo}</span>
                        <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <p className="text-gray-500 text-lg">Not available</p>
                    )}
                  </div>

                  {/* Email */}
                  <div
                    className="space-y-3 animate-slideIn"
                    style={{ animationDelay: "0.2s" }}
                  >
                    <h3 className="text-xl font-semibold text-gray-800">Email</h3>
                    {email ? (
                      <a
                        href={`mailto:${email}`}
                        className="text-primary hover:text-primary-dark font-medium text-lg transition-colors duration-200 break-all inline-flex items-center gap-2 group"
                      >
                        <span>{email}</span>
                        <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <p className="text-gray-500 text-lg">Not available</p>
                    )}
                  </div>

                  {/* Mailing Address */}
                  <div
                    className="space-y-3 animate-slideIn"
                    style={{ animationDelay: "0.3s" }}
                  >
                    <h3 className="text-xl font-semibold text-gray-800">
                      Mailing Address
                    </h3>
                    <div className="space-y-2">
                      {address ? (
                        <>
                          <p className="text-gray-600 leading-relaxed">{address}</p>
                          {googleMapsLink && (
                            <a
                              href={googleMapsLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary-dark text-sm inline-flex items-center gap-1"
                            >
                              View on Google Maps →
                            </a>
                          )}
                        </>
                      ) : (
                        <p className="text-gray-500">Address not available</p>
                      )}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="pt-4">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      Connect With Us
                    </h3>
                    {socialLinksArray.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {socialLinksArray.map((social, index) => (
                          <a
                            key={index}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="p-2.5 rounded text-white hover:scale-110 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center"
                            style={{ backgroundColor: social.color }}
                            aria-label={`Follow us on ${social.label}`}
                            title={social.label}
                          >
                            <social.icon className="text-xl" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No social links available</p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactUs;