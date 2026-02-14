import React,{useState} from "react"
import Header from "./Header"
import Footer from "./Footer";
import ProductListPage from "./ProductListPage";
import { Route, Routes } from "react-router-dom";
import ProductDetail from "./ProductDetail";



 function App() {
  
return(
  <div className="bg-gray-400 w-screen h-screen">
  <Header></Header>
 <Routes>
  <Route index element={<ProductListPage/>}></Route>
  <Route path="/products/:id" element={<ProductDetail/>}></Route>
 </Routes>
  <Footer></Footer>
  </div>
)
  
}
 
export default App;