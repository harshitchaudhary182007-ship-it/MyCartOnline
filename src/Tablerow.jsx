import React from "react";

function Tablerow({num , Index}){
 return (
    <div>
        {num} x {Index} = {num*Index}
    </div>
 )
}

export default Tablerow;