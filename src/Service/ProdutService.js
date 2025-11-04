import axios from "axios";

const BASE_URL = "http://localhost:5001/products";

export class ProductService {
  static getAllProducts() {
    // Fetch products from local json-server
    return axios.get(BASE_URL);
  }

  static addProduct(product) {
    // Add a new product
    return axios.post(BASE_URL, product);
  }

  static deleteProduct(id) {
    // Delete a product
    return axios.delete(`${BASE_URL}/${id}`);
  }

  static getProductById(id) {
    // Get a single product
    return axios.get(`${BASE_URL}/${id}`);
  }

  static updateProduct(id, updatedProduct) {
    // Update a product
    return axios.put(`${BASE_URL}/${id}`, updatedProduct);
  }
}
