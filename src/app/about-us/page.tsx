import WhoWeAre from "@/components/AboutUs/WhoWeAre";
import { AboutData } from "@/types/aboutDataTypes";
import { apiClient } from "@/utils/apiClient";

interface ApiResponse {
  success: boolean;
  message: string;
  data: AboutData[];
}

const AboutUsPage = async () => {
  const response = (await apiClient("/api/about")) as ApiResponse;

  if (!response.success || !response.data?.[0]) {
    console.error("Failed to fetch About us data:", response.message);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            About us Information Unavailable
          </h1>
          <p className="text-gray-600">
            Please try again later or contact support directly.
          </p>
        </div>
      </div>
    );
  }

  const aboutInfo = response.data[0];

  return (
    <div>
      <WhoWeAre aboutInfo={aboutInfo} />
    </div>
  );
};

export default AboutUsPage;
