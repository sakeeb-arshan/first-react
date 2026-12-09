import '../Banner/Banner.css'
import {useNavigate} from "react-router-dom"

function Banner() {

    const students = ["shifa", "sakeeb", "aswin", "shafna","suhail"]
    let navigate = useNavigate()
    function handleclick(){
        navigate('/login')
    }

    return (
        <>
            <h2 className='heading'>this is banner</h2>

            <ul>
                {   students.map((st) => (
                        <li key={st}>{st}</li>

                    ))
                }
            </ul>
                <button onClick={handleclick}>login</button>
        </>

    )
}
export default Banner 