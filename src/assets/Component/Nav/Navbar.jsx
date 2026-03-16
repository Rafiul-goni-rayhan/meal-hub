
import './Navbar.css'
import navImg from "../../../assets/food.avif"
const Navbar = () => { 
  return (
    <nav className={"navdsn"}>
        <div className={"nav-left"}>
            <img src={navImg} alt="" />
            <p>meal hub</p>
        </div>
        <div className={"nav-right"}>
            <p>About </p>
            <p>Orders </p>
            <p>contact</p>
            <p>Blogs</p>
            <p>Home</p>
        </div>
    </nav>
  )
}

export default Navbar