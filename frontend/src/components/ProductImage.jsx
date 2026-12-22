import { useState } from "react";
import { getProductCategory, getProductImage } from "../utils/productUtils.js";

export default function ProductImage({ product, className = "", variant = "card" }) {
  const imageUrl = getProductImage(product);
  const category = getProductCategory(product);
  const [failedUrl, setFailedUrl] = useState("");
  const failed = Boolean(imageUrl) && failedUrl === imageUrl;

  const containerClass = ["product-image", variant === "detail" ? "product-image-detail" : "", className]
    .filter(Boolean)
    .join(" ");

  if (imageUrl && !failed) {
    return (
      <div className={containerClass}>
        <img
          src={imageUrl}
          alt={product?.name || "Product image"}
          loading={variant === "detail" ? "eager" : "lazy"}
          onError={() => setFailedUrl(imageUrl)}
        />
      </div>
    );
  }

  return (
    <div className={`${containerClass} product-image-placeholder`} role="img" aria-label={`${product?.name || "Product"} image unavailable`}>
      <svg
        width={variant === "detail" ? 56 : 36}
        height={variant === "detail" ? 56 : 36}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
      <span>{category || "Product preview"}</span>
    </div>
  );
}
