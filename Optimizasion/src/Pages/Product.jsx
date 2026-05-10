import React, {lazy,Suspense} from "react";
import {Product1} from '../components/index.js'
const Product2 = lazy(()=>import('../components/index.js').then(m=>({default:m.Product2})));
const Product3 = lazy(()=>import('../components/index.js').then(m=>({default:m.Product3})));

function Product() {
    return ( 
        <div>
            <Product1 />
            <Suspense fallback={<div>Loading ... </div>}>
                <Product2 />
            </Suspense>
            <Suspense fallback={<div>Loading ... </div>}>
                <Product3 />
            </Suspense>
        </div>
     );
}

export default Product;