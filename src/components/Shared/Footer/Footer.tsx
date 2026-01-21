import { ContactData } from "@/types/contactDataTypes";
import { apiClient } from "@/utils/apiClient";
import FooterClient from "./FooterClient";


interface ApiResponse {
  success: boolean;
  message: string;
  data: ContactData[];
}

const Footer = async () => {
  const response = (await apiClient("/api/contact")) as ApiResponse;

  if (!response.success || !response.data?.[0]) {
    console.error("Failed to fetch contact data:", response.message);
    // Return fallback or error state
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Contact Information Unavailable
          </h1>
          <p className="text-gray-600">
            Please try again later or contact support directly.
          </p>
        </div>
      </div>
    );
  }

  const contactInfo = response.data[0];

  return (
    <div>
      <FooterClient contactInfo={contactInfo} />
    </div>
  );
};


export default Footer;
