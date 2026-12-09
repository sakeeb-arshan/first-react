// import { useEffect, useState } from "react"
// import { Link } from "react-router-dom"

// function Products(){
//     // let [count,SetCount] = useState(0)
//     let [products,SetProduct] = useState([])
//     // function increase(){
//     //     SetCount(count + 1)
//     // }

//     // function decrease(){
//     //     SetCount(count - 1)
//     // }
//     //  console.log("this is for testing use effect"); 
     
//     // useEffect(()=>{
//     //     console.log("this is from use effect");
        
//     // },[])

//     async function getAllProducts() {
//         let response = await fetch("https://fakestoreapi.com/products")
//         let data = await response.json()
//         SetProduct(data)
//     }

//     useEffect(()=>{
//         getAllProducts()
//     },[])

//     return (
//         <>
//             {/* <button onClick={increase}>+</button>  
//             <button onClick={decrease}>-</button>
//             <h2 className="container">{count}</h2> */}
//             {/* bootstrap test */} 
//             {/* <h2 className="container-fluid">hey guys</h2>  */}

//             {products.map((p)=>( 
//                 <div>
//                     <h3 style={{fontSize:"10px"}}>{p.title}</h3>
//                     <img width={"200px"} src={p.image} alt="" />
//                     <Link to={`/products/${p.id}`}>
//                     <button>product details</button>
//                     </Link>

//                 </div>

//             ))}

//         </>
//     )
// }
// export default Products

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import style from "../Products/Products.module.css";

export default function Products() {

    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    const location = useLocation();

    const searchText = location.state?.searchText || "";

    const getAllProducts = async () => {
        let response = await fetch(
            "https://fakestoreapi.com/products"
        );

        let data = await response.json();

        setProducts(data);
    };

    useEffect(() => {
        getAllProducts();
    }, []);

    useEffect(() => {

        const filtered = products.filter((product) =>
            product.title.toLowerCase().includes(searchText.toLowerCase())
        );

        setFilteredProducts(filtered);

    }, [searchText, products]);

    return (
        <div>
            <h1>Products Page</h1>

            {filteredProducts.length > 0 ? (

                <div className={style.grid}>
                    {filteredProducts.map((product) => (

                        <div className={style.card} key={product.id}>
                            <div className={style.imageWrap}>
                                <img
                                    className={style.image}
                                    src={product.image}
                                    alt={product.title}
                                />
                            </div>

                            <div className={style.body}>
                                <span className={style.category}>{product.category}</span>
                                <h4 className={style.title}>{product.title}</h4>

                                <div className={style.rating}>
                                    <span className={style.star}>★</span> {product.rating.rate} ({product.rating.count})
                                </div>

                                <div className={style.footer}>
                                    <span className={style.price}>${product.price}</span>

                                    <Link to={`/products/${product.id}`}>
                                        <button className={style.btn}>Product Details</button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                    ))}
                </div>

            ) : (
                <h3>No Products Found</h3>
            )}

        </div>
    );
}