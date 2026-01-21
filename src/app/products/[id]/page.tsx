import Container from "@/components/Container/Container";
import { apiClient } from "@/utils/apiClient";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { IoLogoApple } from "react-icons/io";
import googlePlayStore from "../../../../public/assets/google-play.png";
import { ProductType } from "@/types/productDataTypes";
import RichTextDisplay from "@/components/ui/RichTextDisplay";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: PageProps) {
  const { id } = await params;
  let product: ProductType | null = null;

  try {
    product = await apiClient(`/api/product/${id}`);
  } catch (error) {
    console.error("Error fetching product:", error);
    notFound();
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="my-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-8"
          >
            <FaArrowLeft />
            Back to Products
          </Link>

          {/* Header with image and name */}
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div
              className="bg-white border rounded-2xl p-3 shadow-md"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Image
                src={product.image || "/placeholder.png"}
                alt={product.productName}
                width={200}
                height={200}
                priority
                className="object-contain rounded-2xl"
              />
            </div>

            <div data-aos="fade-down">
              <h1 className="text-4xl font-bold text-gray-800 mb-10">
                {product.productName}
              </h1>

              {/* Store buttons */}
              <div>
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* App Store Button */}
                  {product.appStore?.status && product.appStore?.link ? (
                    <Link
                      href={product.appStore.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-black hover:bg-white text-white hover:text-gray-900 px-2 py-3 rounded-lg inline-flex items-center gap-3 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
                      data-aos="zoom-in"
                      data-aos-delay="300"
                    >
                      <IoLogoApple size={40} className="flex-shrink-0" />
                      <div className="text-left">
                        <p className="text-xs text-white/80 group-hover:text-gray-600 mb-0.5">
                          Download on the
                        </p>
                        <p className="text-lg font-semibold">App Store</p>
                      </div>
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="group bg-gray-300 text-gray-500 px-2 py-3 rounded-lg inline-flex items-center gap-3 cursor-not-allowed"
                      data-aos="zoom-in"
                      data-aos-delay="300"
                    >
                      <IoLogoApple size={40} className="flex-shrink-0" />
                      <div className="text-left">
                        <p className="text-xs text-gray-500 mb-0.5">
                          Download on the
                        </p>
                        <p className="text-lg font-semibold">App Store</p>
                        <p className="text-xs text-red-500">(Unavailable)</p>
                      </div>
                    </button>
                  )}

                  {/* Google Play Button */}
                  {product.playStore?.status && product.playStore?.link ? (
                    <Link
                      href={product.playStore.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-black hover:bg-white text-white hover:text-gray-900 px-4 py-3 rounded-lg inline-flex items-center gap-3 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
                      data-aos="zoom-in"
                      data-aos-delay="350"
                    >
                      <Image
                        src={googlePlayStore}
                        alt="Play store"
                        width={35}
                        height={35}
                        className="flex-shrink-0"
                      />
                      <div className="text-left">
                        <p className="text-xs text-white/80 group-hover:text-gray-600 mb-0.5 uppercase">
                          Get it on
                        </p>
                        <p className="text-md font-semibold">Google Play</p>
                      </div>
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="group bg-gray-300 text-gray-500 px-4 py-3 rounded-lg inline-flex items-center gap-3 cursor-not-allowed"
                      data-aos="zoom-in"
                      data-aos-delay="350"
                    >
                      <Image
                        src={googlePlayStore}
                        alt="Play store"
                        width={35}
                        height={35}
                        className="flex-shrink-0"
                      />
                      <div className="text-left">
                        <p className="text-xs text-gray-500 mb-0.5 uppercase">
                          Get it on
                        </p>
                        <p className="text-md font-semibold">Google Play</p>
                        <p className="text-xs text-red-500">(Unavailable)</p>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Description with RichTextDisplay */}
          <div className="mt-10" data-aos="fade-up" data-aos-duration="3000">
            <RichTextDisplay 
              html={product.description || ""}
              className="max-w-3xl mb-6"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}