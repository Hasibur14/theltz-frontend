"use client";

import { FormData, FormErrors } from "@/types/contactDataTypes";
import { LoaderCircle } from "lucide-react";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiRefreshCw, FiVolume2 } from "react-icons/fi";
import Swal from "sweetalert2";

interface CaptchaData {
  visual: string;
  audio: string;
}

const baseURL = process.env.NEXT_PUBLIC_API_URL;

const EnquiryUs: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    reason: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [userCaptcha, setUserCaptcha] = useState<string>("");
  const [captcha, setCaptcha] = useState<CaptchaData>({
    visual: "",
    audio: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);

  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const generateCaptcha = (): CaptchaData => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789";
    let visual = "";
    let audioDescription = "";

    for (let i = 0; i < 6; i++) {
      const char = chars.charAt(Math.floor(Math.random() * chars.length));
      visual += char;

      if (char >= "a" && char <= "z") {
        audioDescription += `lowercase ${char} `;
      } else if (char >= "A" && char <= "Z") {
        audioDescription += `uppercase ${char.toLowerCase()} `;
      } else {
        audioDescription += `number ${char} `;
      }
    }

    return { visual, audio: audioDescription.trim() };
  };

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  useEffect(() => {
    return () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const refreshCaptcha = () => {
    setIsLoading(true);

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      speechRef.current = null;
    }

    setCaptcha(generateCaptcha());
    setUserCaptcha("");

    if (errors.captcha) {
      setErrors((prev) => ({ ...prev, captcha: "" }));
    }

    setTimeout(() => setIsLoading(false), 300);
  };

  const speakCaptcha = () => {
    if (window.speechSynthesis.speaking && speechRef.current) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      speechRef.current = null;
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      `Please type: ${captcha.audio}`
    );
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = "en-US";

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      speechRef.current = null;
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      speechRef.current = null;
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.reason) {
      newErrors.reason = "Please select a reason";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Message is required";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Message must be at least 10 characters";
    }

    if (!userCaptcha.trim()) {
      newErrors.captcha = "CAPTCHA is required";
    } else if (userCaptcha.length !== 6) {
      newErrors.captcha = "CAPTCHA must be exactly 6 characters";
    } else if (userCaptcha !== captcha.visual) {
      newErrors.captcha =
        "CAPTCHA does not match. Please check case sensitivity.";

      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= 3) {
        setTimeout(() => {
          refreshCaptcha();
          setAttempts(0);
          toast.error("New CAPTCHA generated after multiple failed attempts");
        }, 500);
      }
    } else {
      if (attempts > 0) setAttempts(0);
    }

    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      const firstError = Object.keys(newErrors)[0] as keyof FormErrors;
      if (firstError === "captcha") {
        document
          .querySelector<HTMLInputElement>('input[placeholder*="CAPTCHA"]')
          ?.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        reason: formData.reason,
        description: formData.description.trim(),
      };

      const response = await fetch(`${baseURL}/api/enquiry-us`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json(); // Parse the response

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }

      // Check for success based on the response structure
      if (!result.success) {
        throw new Error(result.message || "Failed to send message");
      }

      Swal.fire({
        title: "Success!",
        text: result.message || "Your message has been sent successfully.",
        icon: "success",
        confirmButtonColor: "#1a5632",
        timer: 3000,
      });

      toast.success(result.message || "Message sent successfully!");

      // Reset form
      setFormData({ name: "", email: "", reason: "", description: "" });
      setUserCaptcha("");
      refreshCaptcha();
      setErrors({});
      setAttempts(0);
    } catch (error) {
      console.error("Error submitting form:", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to send message. Please try again.";

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCaptchaInput = (e: ChangeEvent<HTMLInputElement>) => {
    const filteredValue = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
    setUserCaptcha(filteredValue);

    if (errors.captcha) {
      setErrors((prev) => ({ ...prev, captcha: "" }));
    }
  };

  const displayCaptcha = captcha.visual.split("").map((char, index) => {
    const isUppercase =
      char === char.toUpperCase() && char !== char.toLowerCase();
    const isNumber = /[0-9]/.test(char);

    return (
      <span
        key={index}
        className={`inline-block mx-0.5 ${
          isUppercase
            ? "text-blue-600 font-black"
            : isNumber
            ? "text-green-600 font-bold"
            : "text-gray-800 font-semibold"
        }`}
        title={
          isUppercase
            ? "Uppercase letter"
            : isNumber
            ? "Number"
            : "Lowercase letter"
        }
      >
        {char}
      </span>
    );
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name Input */}
      <div>
        <input
          type="text"
          name="name"
          placeholder="Your Name*"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-3 py-2 bg-gray-50 border rounded text-base transition-all duration-300 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-purple-100 ${
            errors.name ? "border-red-400 bg-red-50" : "border-gray-200"
          }`}
          disabled={isSubmitting}
        />
        {errors.name && (
          <p className="mt-2 text-sm text-red-600 font-medium">{errors.name}</p>
        )}
      </div>

      {/* Email Input */}
      <div>
        <input
          type="email"
          name="email"
          placeholder="E-Mail*"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-3 py-2 bg-gray-50 border rounded text-base transition-all duration-300 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-purple-100 ${
            errors.email ? "border-red-400 bg-red-50" : "border-gray-200"
          }`}
          disabled={isSubmitting}
        />
        {errors.email && (
          <p className="mt-2 text-sm text-red-600 font-medium">
            {errors.email}
          </p>
        )}
      </div>

      {/* Reason Select */}
      <div>
        <select
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          className={`w-full px-3 py-2 bg-gray-50 border rounded text-base transition-all duration-300 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-purple-100 appearance-none cursor-pointer ${
            errors.reason ? "border-red-400 bg-red-50" : "border-gray-200"
          }`}
          disabled={isSubmitting}
        >
          <option value="">--Select a reason--</option>
          <option value="general">General Inquiry</option>
          <option value="support">Technical Support</option>
          <option value="sales">Sales Question</option>
          <option value="partnership">Partnership Opportunity</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
        {errors.reason && (
          <p className="mt-2 text-sm text-red-600 font-medium">
            {errors.reason}
          </p>
        )}
      </div>

      {/* Message Textarea */}
      <div>
        <textarea
          name="description"
          placeholder="Leave a message*"
          value={formData.description}
          onChange={handleChange}
          rows={5}
          className={`w-full px-3 py-2 bg-gray-50 border rounded text-base transition-all duration-300 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-purple-100 resize-y ${
            errors.description ? "border-red-400 bg-red-50" : "border-gray-200"
          }`}
          disabled={isSubmitting}
        />
        {errors.description && (
          <p className="mt-2 text-sm text-red-600 font-medium">
            {errors.description}
          </p>
        )}
      </div>

      {/* CAPTCHA Section */}
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* CAPTCHA Input */}
            <div className="flex-1 w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Type the 6 characters exactly as shown"
                  value={userCaptcha}
                  onChange={handleCaptchaInput}
                  className={`w-full px-4 py-3 bg-white border rounded-lg text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono ${
                    errors.captcha
                      ? "border-red-400 bg-red-50"
                      : "border-gray-300"
                  }`}
                  disabled={isSubmitting}
                  autoComplete="off"
                  maxLength={6}
                />
                {userCaptcha.length > 0 && (
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                    {6 - userCaptcha.length}
                  </span>
                )}
              </div>
            </div>

            {/* CAPTCHA Display */}
            <div className="w-full sm:w-auto">
              <div className="flex items-center gap-3">
                {/* CAPTCHA Visual Display */}
                <div
                  className="font-mono text-xl tracking-widest select-none bg-white px-4 py-3 rounded-lg border border-gray-300 min-w-[160px] text-center"
                  aria-label={`CAPTCHA code: ${captcha.visual}`}
                >
                  {displayCaptcha}
                </div>

                {/* Audio Button */}
                <button
                  type="button"
                  onClick={speakCaptcha}
                  disabled={isSubmitting}
                  className={`p-3 rounded-full transition-colors ${
                    isSpeaking
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                  aria-label={
                    isSpeaking ? "Stop audio" : "Listen to audio CAPTCHA"
                  }
                >
                  <FiVolume2 className="w-5 h-5" />
                </button>

                {/* Refresh Button */}
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  disabled={isLoading || isSubmitting}
                  className={`p-3 rounded-full transition-colors ${
                    isLoading
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                  aria-label="Generate new CAPTCHA"
                >
                  <FiRefreshCw
                    className={`w-5 h-5 ${isLoading ? "animate-spin" : ""}`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {errors.captcha && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-700 font-medium flex items-center gap-2">
              <span>⚠</span>
              {errors.captcha}
            </p>
            {attempts > 0 && (
              <p className="text-xs text-red-600 mt-1">
                Still having trouble? Try the audio button or get a new CAPTCHA.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-8 bg-second hover:bg-second-dark text-white text-lg font-semibold rounded-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md hover:shadow-lg cursor-pointer"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <LoaderCircle className="animate-spin w-5 h-5" />
            Sending Message...
          </span>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
};

export default EnquiryUs;
