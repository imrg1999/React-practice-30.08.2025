

function Product({name, price, specification}) {

    return(
        <div className="product">
            <h2>product name: {name}</h2>
            <h2>product price: {price}</h2>
            <h2>Specifications: {specification.color}, {specification.size} </h2>
            
        </div>
        
    )
}

export default Product;