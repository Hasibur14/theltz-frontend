import RichTextDisplay from "@/components/ui/RichTextDisplay";
import { PrivacyPolicyData } from "@/types/policyDataTypes";
import { apiClient } from "@/utils/apiClient";

interface ApiResponse {
  success: boolean;
  message: string;
  data: PrivacyPolicyData[];
}

const PrivacyPolicy = async () => {
  const response = await apiClient("/api/privacy-policy");

  if (!response.success || !response.data || response.data.length === 0) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center">
          <p className="text-gray-500">No privacy policy data available</p>
        </div>
      </section>
    );
  }

  const privacyPolicy = response.data[0];

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1
          className="text-3xl md:text-4xl font-bold text-rose-600"
          data-aos="fade-down"
        >
          {privacyPolicy.title}
        </h1>
        <p className="mt-4 text-sm text-gray-500" data-aos="fade-down">
          Last updated: {new Date(privacyPolicy.updatedAt).toLocaleDateString()}
        </p>
      </div>

      <div className="mt-10" data-aos="zoom-in">
        <RichTextDisplay
          html={privacyPolicy.description || ""}
          className="max-w-3xl mx-auto"
        />
      </div>
    </section>
  );
};

export default PrivacyPolicy;
