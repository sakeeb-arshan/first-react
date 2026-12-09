import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function ProductDetails() {
    let navigate = useNavigate()
    let { id } = useParams()
    let [product, SetProduct] = useState([])
    function eventClicker() {
        navigate(-1)
    }

    async function getProduct() {
        let response = await fetch(`https://fakestoreapi.com/products/${id}`)
        let data = await response.json()
        SetProduct(data)
    }
    useEffect(() => {
        getProduct()
    }, [id])
    return (
        <>

            <div>product details
                <h1>{id}</h1>

                <h1>{product.title}</h1>
                <img width={"200px"} src={product.image} alt="" />
                

            </div>
            <button onClick={eventClicker}>back</button>

        </>
    )
}
export default ProductDetails