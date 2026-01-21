import Image from "next/image";
import Link from "next/link";
import { FaGooglePlay } from "react-icons/fa";
import { SiAppstore } from "react-icons/si";
import Container from "../Container/Container";
import { apiClient } from "@/utils/apiClient";
import { ProductType } from "@/types/productDataTypes";

const Products = async () => {
  const productsData = await apiClient("/api/product");

  const sortedProducts = [...productsData].sort((a, b) => {
    const priorityA = a.priority || 0;
    const priorityB = b.priority || 0;
    return priorityB - priorityA; // Descending order
  });

  const products: ProductType[] = sortedProducts.slice(0, 4);

  return (
    <div className="bg-neutral-50 py-10 lg:py-20">
      <Container>
        <div className="px-4 mb-8">
          <h2
            className="text-4xl md:text-6xl font-bold text-gray-700 text-center"
            data-aos="zoom-in"
          >
            Our Products
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 py-10">
          {products?.map((product, index) => (
            <div
              key={product._id}
              className="flex flex-col"
              data-aos={index < 2 ? "fade-up-right" : "fade-up-left"}
            >
              {/* Card container with consistent height */}
              <div className="bg-white shadow-md transition-all duration-700 transform border border-gray-100 overflow-hidden group hover:scale-110 h-full flex flex-col">
                {/* Clickable Product Content Area */}
                <Link href={`/products/${product._id}`} className="flex-1">
                  <div className="flex flex-col items-center justify-center p-6 transition-all duration-300 min-h-48 cursor-pointer hover:bg-gray-50">
                    <div className="text-center w-full">
                      <div className="flex justify-center items-center mb-4">
                        <Image
                          src={product.image}
                          alt={product.productName}
                          width={140}
                          height={140}
                          className="rounded-xl object-contain max-h-36"
                        />
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-600 line-clamp-2 min-h-[3.5rem] flex items-center justify-center hover:text-blue-600 transition-colors">
                        {product.productName}
                      </h3>
                    </div>
                  </div>
                </Link>

                {/* Store Links - Always at bottom (NOT clickable for product details) */}
                <div className="mt-auto p-5">
                  <div className="flex gap-5 items-center justify-center">
                    {/* App Store */}
                    <div className="relative group/store">
                      <div className="relative">
                        <Link href={product.appStore.link}>
                          <button
                            disabled={!product.appStore.status}
                            className={`p-2 rounded-xl transition-all duration-500 ease-out border-2 border-gray-200 cursor-pointer ${
                              product.appStore.status
                                ? "bg-gradient-to-t hover:to-sky-400 hover:from-blue-600 transition-all duration-500"
                                : ""
                            }`}
                          >
                            <SiAppstore className="text-gray-300 text-3xl" />
                          </button>
                        </Link>

                        {/* Status Indicator on Hover */}
                        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover/store:opacity-100 group-hover/store:-top-10 transition-all duration-1000 ease-out pointer-events-none">
                          <div className="bg-neutral-100 text-gray-700 text-md px-2 py-1 rounded shadow whitespace-nowrap">
                            {product.appStore.status
                              ? "Available"
                              : "Unavailable"}
                          </div>
                          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-1 w-2 h-2 bg-neutral-100 rotate-45"></div>
                        </div>
                      </div>
                    </div>

                    {/* Google Play Store */}
                    <div className="relative group/store">
                      <div className="relative">
                        <Link href={product.playStore.link}>
                          <button
                            disabled={!product.playStore.status}
                            className={`p-2 rounded-xl transition-all border-2 border-gray-200 duration-500 ease-out cursor-pointer ${
                              product.playStore.status
                                ? "bg-gradient-to-tl hover:from-[#34A853] hover:via-[#4285F4] hover:to-[#FBBC05] transition-all duration-500"
                                : ""
                            }`}
                          >
                            <FaGooglePlay className="text-gray-300 text-3xl" />
                          </button>
                        </Link>

                        {/* Status Indicator on Hover */}
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover/store:opacity-100 group-hover/store:-top-10 transition-all duration-1000 ease-out pointer-events-none">
                          <div className="bg-stone-100 text-gray-700 text-md px-2 py-1 rounded shadow whitespace-nowrap">
                            {product.playStore.status
                              ? "Available"
                              : "Unavailable"}
                          </div>
                          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-1 w-2 h-2 bg-neutral-100 rotate-45"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-10">
          <Link href="/products">
            <button
              className="px-8 py-2 bg-gradient-to-b from-second to-second-dark hover:from-transparent hover:to-transparent border-2 border-second text-white hover:text-second font-bold text-md rounded-full transition-all duration-700 cursor-pointer"
              data-aos="zoom-in-up"
            >
              View More
            </button>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default Products;
