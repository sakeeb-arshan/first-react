import { useNavigate } from 'react-router-dom'
function Login() {

    let navigate = useNavigate()
    function eventClicker() {
        navigate(-1)
    }
    return (
        <>
            <div style={{ height: "100vh", backgroundColor: "honeydew", textAlign: "center", paddingTop: "25%" }}>Login
               <br /> <br /> <button onClick={eventClicker}>button</button>
            </div>


        </>
    )
}

export default Login