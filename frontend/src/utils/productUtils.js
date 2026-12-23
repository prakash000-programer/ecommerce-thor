export const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Product Name: A to Z" },
  { value: "name-desc", label: "Product Name: Z to A" },
];

export const ALL_CATEGORIES = "all";

export function formatPrice(price) {
  const numericPrice = Number(price);
  if (!Number.isFinite(numericPrice)) {
    return "Price unavailable";
  }
  return `$${numericPrice.toFixed(2)}`;
}

export function getProductImage(product) {
  if (!product || typeof product !== "object") {
    return "";
  }
  const candidate = product.imageUrl ?? product.image_url ?? product.image ?? "";
  return typeof candidate === "string" ? candidate.trim() : "";
}

export function getProductCategory(product) {
  if (!product || typeof product !== "object") {
    return "";
  }
  const candidate = product.category ?? product.categoryName ?? product.category_name ?? "";
  return typeof candidate === "string" ? candidate.trim() : "";
}

export function getProductStock(product) {
  if (!product || typeof product !== "object") {
    return { status: "unknown", label: "", canPurchase: true, quantity: null };
  }

  const rawQuantity =
    product.stock ?? product.stockQuantity ?? product.stock_quantity ?? product.inventory;

  if (rawQuantity !== undefined && rawQuantity !== null && rawQuantity !== "") {
    const quantity = Number(rawQuantity);
    if (Number.isFinite(quantity)) {
      if (quantity <= 0) {
        return {
          status: "out_of_stock",
          label: "Out of stock",
          canPurchase: false,
          quantity: 0,
        };
      }
      if (quantity <= 5) {
        return {
          status: "low_stock",
          label: `Low stock (${quantity} left)`,
          canPurchase: true,
          quantity,
        };
      }
      return {
        status: "in_stock",
        label: `In stock (${quantity})`,
        canPurchase: true,
        quantity,
      };
    }
  }

  const rawBoolean = product.inStock ?? product.in_stock ?? product.available;
  if (typeof rawBoolean === "boolean") {
    return rawBoolean
      ? { status: "in_stock", label: "In stock", canPurchase: true, quantity: null }
      : { status: "out_of_stock", label: "Out of stock", canPurchase: false, quantity: 0 };
  }

  return { status: "unknown", label: "", canPurchase: true, quantity: null };
}

export function extractCategories(products) {
  const unique = new Set();
  for (const product of products) {
    const category = getProductCategory(product);
    if (category) {
      unique.add(category);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortProducts(
  products,
  { searchQuery = "", selectedCategory = ALL_CATEGORIES, sortBy = "default" } = {},
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedCategory = selectedCategory.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const name = typeof product?.name === "string" ? product.name.toLowerCase() : "";
    const matchesSearch = !normalizedQuery || name.includes(normalizedQuery);

    if (!matchesSearch) {
      return false;
    }

    if (!normalizedCategory || normalizedCategory === ALL_CATEGORIES) {
      return true;
    }

    const category = getProductCategory(product).toLowerCase();
    return category === normalizedCategory;
  });

  const sorted = [...filtered];

  const getSortablePrice = (product) => {
    const value = Number(product?.price);
    return Number.isFinite(value) ? value : null;
  };

  switch (sortBy) {
    case "price-asc":
      sorted.sort((a, b) => {
        const priceA = getSortablePrice(a);
        const priceB = getSortablePrice(b);
        if (priceA === null && priceB === null) return 0;
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return priceA - priceB;
      });
      break;
    case "price-desc":
      sorted.sort((a, b) => {
        const priceA = getSortablePrice(a);
        const priceB = getSortablePrice(b);
        if (priceA === null && priceB === null) return 0;
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return priceB - priceA;
      });
      break;
    case "name-asc":
      sorted.sort((a, b) => String(a?.name || "").localeCompare(String(b?.name || "")));
      break;
    case "name-desc":
      sorted.sort((a, b) => String(b?.name || "").localeCompare(String(a?.name || "")));
      break;
    default:
      break;
  }

  return sorted;
}
