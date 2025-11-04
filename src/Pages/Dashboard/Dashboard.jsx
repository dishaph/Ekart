import React, { useEffect, useState } from "react";
import "./Dashboard.scss";
import Grid from "@mui/material/Grid";
import useFetch from "../../Hooks/UseFetch";
import ProductCard from "../../Components/ProductCard/ProductCard";

const Dashboard = () => {
    const { data: products, loading, error } = useFetch();
    const [searchTerm, setSearchTerm] = useState("");

    // Filtered list
    const filteredProducts = products.filter((p) => {
        const name = p.name ? p.name.toLowerCase() : "";
        const brand = p.brand ? p.brand.toLowerCase() : "";
        const category = p.category ? p.category.toLowerCase() : "";
        const query = searchTerm.toLowerCase();

        return (
            name.includes(query) || brand.includes(query) || category.includes(query)
        );
    });
    

    //Test Error Boundary for render crash
    // if (true) {
    //     throw new Error("Test render crash!");
    //   }
    
    if (loading) return <h3>Loading products...</h3>;
    if (error) return <h3>Error: {error}</h3>;

    return (
        <div className="dashboard">
            <h2>All Products</h2>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by name, brand, or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {filteredProducts.length === 0 ? (
                <p className="no-results">No products found!</p>
            ) : (
                <Grid container spacing={{ xs: 2, sm:3, md: 4 }} >
                    {filteredProducts.map((product) => (
                        <Grid item xs={12} sm={6} md={3} key={product.id}>
                            <ProductCard product={product} />
                        </Grid>
                    ))}
                </Grid>
            )}


        </div>
    );
};

export default Dashboard;
