"use client";

import { FC } from "react";
import Container from "../Container/Container";
import * as Icons from "lucide-react";
import { SiAppstore } from "react-icons/si";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Stat {
  label: string;
  icon: string;
}

interface AboutInfo {
  mainTitle: string;
  mainDescription: string;
  features: Feature[];
  stats: Stat[];
}

interface AboutUsProps {
  aboutInfo: AboutInfo;
}

const WhoWeAre: FC<AboutUsProps> = ({ aboutInfo }) => {
  const { mainTitle, mainDescription, features, stats } = aboutInfo || {};

  const getIconComponent = (iconName: string) => {
    // If using lucide-react
    const IconComponent = (Icons as any)[iconName];
    return IconComponent || Icons.HelpCircle;
  };

  // Helper function for stat icons (different library)
  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case "SiAppstore":
        return SiAppstore;
      case "Users":
        return Icons.Users;
      case "Download":
        return Icons.Download;
      case "Star":
        return Icons.Star;
      default:
        return Icons.Star;
    }
  };

  return (
    <Container className="py-10 lg:py-20 text-center">
      {/* Heading */}
      <h2
        className="text-4xl md:text-6xl font-bold text-gray-700 mb-6"
        data-aos="zoom-in"
      >
        {mainTitle}
      </h2>
      <p
        className="max-w-5xl mx-auto text-gray-600 font-medium text-sm lg:text-lg leading-relaxed"
        data-aos="fade-up"
        data-aos-anchor-placement="bottom-bottom"
      >
        {mainDescription}
      </p>

      {/* Features */}
      {features && features.length > 0 && (
        <div className="grid md:grid-cols-2 gap-x-20 gap-y-16 mt-20 text-left">
          {features.map((item, index) => {
            const IconComponent = getIconComponent(item.icon);
            return (
              <div key={index} className="flex gap-6" data-aos="zoom-out-up">
                <div className="flex-shrink-0">
                  <IconComponent className="w-10 h-10 text-second" />
                </div>
                <div>
                  <h4 className="text-xl lg:text-2xl font-bold text-gray-700 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm md:text-md text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Stats */}
      {stats && stats.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-24 max-w-3xl mx-auto">
          {stats.map((stat, index) => {
            const StatIcon = getStatIcon(stat.icon);
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center bg-gradient-to-t from-primary-dark to-primary text-white py-5 rounded group hover:shadow-lg transition-all duration-500"
                data-aos="flip-up"
              >
                <StatIcon className="w-12 h-12 mb-3 group-hover:scale-105 transition-all duration-500" />
                <p className="text-md font-medium group-hover:scale-105 transition-all duration-500">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </Container>
  );
};

export default WhoWeAre;
