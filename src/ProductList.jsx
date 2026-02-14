import React from "react";
import Product from "./Product";



function ProductList({products}) {
    return(
        <div className="flex flex-wrap gap-3 m-3">
        {products.map(function(item){
            return(
            <Product
            key={item.id} {...item}
            />
            )})}
            
         </div>
    )
}

export default ProductList;