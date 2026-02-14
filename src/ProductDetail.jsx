import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { GrFormNext } from "react-icons/gr";

import { dataFromAPI } from "./dataFromApi";
import { getProductData } from "./api";
import Loading from "./Loading";

function ProductDetail(){
    const {id} = useParams();
    const [product,setProducts] = useState();

    useEffect(function(){
       const p = getProductData(id)

       p.then(function(response){
        setProducts(response.data)
       })
    }, [])


    return (
  <>
    {product ? (
      <>
       <Link to="/" className="text-black"><IoMdArrowBack />
</Link>
        <div>
          <img className="w-36" src={product.thumbnail} />
          <h1>{product.title}</h1>
          <input className="border" value={1} type="text" />
          <button>Add to Cart</button>
        </div>
        <Link to={"/products/" +(id - 1)} className="text-cyan-400">
        <GrPrevious /> Previous
        </Link>
        <Link to={"/products/" +(id +1)}className="text-cyan">
        <GrFormNext /> Next
        </Link>
      </>
    ) : (
      <Loading />
    )}
  </>
);

}
export default ProductDetail;