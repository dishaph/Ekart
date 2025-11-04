import { useEffect, useState } from "react";
import { ProductService } from "../Service/ProdutService"; // adjust path if needed

/**
 * Custom hook that handles fetching, loading, and error states.
 * Internally uses ProductService for API calls.
 */
const useFetch = (endpoint = "all") => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        let response;
        if (endpoint === "all") {
          response = await ProductService.getAllProducts();
        } else {
          response = await ProductService.getProductById(endpoint);
        }

        if (isMounted) {
          setData(response.data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Error fetching data");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false; // cleanup on unmount
    };
  }, [endpoint]);

  return { data, loading, error, setData };
};

export default useFetch;
