import { products } from "../models/Product.js";

export function listProducts(_request, response) {
  response.json(products);
}
