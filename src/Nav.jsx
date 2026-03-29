//import './navbar.css'
const Navbar = ()=>{

    const navstyle ={
             width: "100%",
            padding: "9px 12px",
            backgroundColor: "cadetblue",
            borderRadius: "6px",
            display: "flex",
            justifyContent: "space-between",
            color: "white",
    }

    const ulSt = {
        display: "flex",
        gap: "14px",
        marginRight: "30px",
        alignItems: "center",
    }
    const hrefList = [
        {
            text: "Home",
            href: "/home"
        },
         {
            text: "About",
            href: "/about"
        },
         {
            text: "Services",
            href: "/srevices"
        },
         {
            text: "Contact",
            href: "/Cntact"
        },
    ]
    return (
        <nav style={navstyle}>
            <h1>LOGO</h1>
            <ul style={ulSt}>
              {hrefList.map((item)=>(
                <li style={{ listStyleType: "none"}} key={item.href}>
                    <a style={{textDecoration: "none", color: "white"}} href={item.href}>{item.text}</a>
                </li>
              ))}
            </ul>
        </nav>
    )
}
export default Navbar;