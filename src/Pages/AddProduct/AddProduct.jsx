import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { ProductService } from "../../Service/ProdutService";
import useFetch from "../../Hooks/UseFetch";
import "./AddProduct.scss";

const AddProduct = () => {
  const navigate = useNavigate();
  const { data, setData } = useFetch();

  // Validation schema
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Product name must be at least 3 characters")
      .required("Product name is required"),
    brand: Yup.string().required("Brand name is required"),
    category: Yup.string().required("Category is required"),
    price: Yup.number()
      .positive("Price must be a positive number")
      .required("Price is required"),
    stock: Yup.number()
      .integer("Stock must be an integer")
      .min(0, "Stock cannot be negative")
      .required("Stock is required"),
    image: Yup.string().url("Must be a valid URL"),
    description: Yup.string()
      .min(10, "Description should be at least 10 characters")
      .required("Description is required"),
  });

  // Default form values
  const initialValues = {
    name: "",
    brand: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  };

  // Submit handler
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const res = await ProductService.addProduct(values);
      // Update local state using custom hook’s setData
      setData((prev) => [...prev, res.data]);
      alert("Product added successfully!");
      resetForm();
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product. Check console for details.");
    }
  };

  return (
    <div className="add-product-container">
      <h1>Add New Product</h1>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="product-form">
            <div className="form-group">
              <label>Product Name</label>
              <Field type="text" name="name" />
              <ErrorMessage name="name" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Brand Name</label>
              <Field type="text" name="brand" />
              <ErrorMessage name="brand" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Category</label>
              <Field type="text" name="category" />
              <ErrorMessage name="category" component="div" className="error" />
            </div>

            <div className="form-row">
              <div className="form-group half">
                <label>Price (₹)</label>
                <Field type="number" name="price" />
                <ErrorMessage name="price" component="div" className="error" />
              </div>

              <div className="form-group half">
                <label>Stock</label>
                <Field type="number" name="stock" />
                <ErrorMessage name="stock" component="div" className="error" />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <Field as="textarea" rows="4" name="description" />
              <ErrorMessage name="description" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <Field type="text" name="image" />
              <ErrorMessage name="image" component="div" className="error" />
            </div>
            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Product"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddProduct;