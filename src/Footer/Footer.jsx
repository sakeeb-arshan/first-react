function Footer() {

    const isLoggedin = true
    if (isLoggedin) {
        return <h1>welcome user to the footer</h1>
                

    } else {
        return <h1>please log in</h1>
    }

    
}

export default Footer