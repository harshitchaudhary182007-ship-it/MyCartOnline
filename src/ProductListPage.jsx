import React,{ useEffect, useState } from "react";
import Productlist from "./productlist"
import NoMatching from "./NoMatching";
import {getProductList} from "./api"
import Loading from "./Loading";

function Productlistpage() {

  const [ProductList,setProductList]= useState([]);
  const [loading,setLoading]= useState(true);
  

  

  const [query, setQuery]=useState("")
  const[sort, setSort]=useState('default')

  useEffect(function(){
    const p = getProductList();
     p.then(function (response) {
      setProductList(response.data.products);
      setLoading(false);
     })
  },
  []);


   
     let data= ProductList.filter(function(item){
      const lowercaseTitle = item.title.toLowerCase();
      const lowercaseQuery = query.toLowerCase();

      return lowercaseTitle.indexOf(lowercaseQuery) !=-1; 
    })

    if (sort == "price"){
      data.sort(function(x,y){
        return x.price-y.price;
      });
    }
    else if(sort == "name"){
      data.sort(function (x,y){
        return x.title < y.title ? -1:1;
      })
    }

   
  function handleQueryChange(event){
    setQuery(event.target.value);
  }

    function handlesortChange(event){
    setSort(event.target.value);
  }

  if(loading){
  return <Loading/>;
}
  

  return (
    <div className="bg-gray-200 w-full  ">
      
      <div className="flex max-w-6xl bg-white justify-self-center items-center flex-col mt-16">
        <div className="flex flex-row mt-2">
          <div className=" border-gray-600 border self-center">
          <select onChange={handlesortChange} value={sort}>
            <option value="default">default sorting</option>
            <option value="price">sort by price</option>
            <option value="name">sort by name</option>
          </select>
      </div>
      <div className="flex p-2 mt-2">
          <input 
          placeholder="search"
           className="border border-gray-500"
           onChange={handleQueryChange}
           />
        </div>
        </div>
        
        
        <div className="flex flex-wrap gap-10 m-3 p-10 mt-8">
        { data.length > 0 && <Productlist products={data} />}
        {data.length == 0 && <NoMatching>No Item Found</NoMatching>}
        {data.length <=1 && <NoMatching>Try something new item</NoMatching>}
        </div>
      </div>

      

    </div>
  )
  
}

export default Productlistpage
