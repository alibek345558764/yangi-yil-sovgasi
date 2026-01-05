import './Header.css'
import logo from "../../assets/IMAGE (1).svg"
import search from "../../assets/search (2).svg"
import shop_bag from "../../assets/shopping_bag (1).svg"

function Header() {
    return (
        <>
            <header>
                <div className="logo">
                    <img src={logo} alt="" />
                </div>
                <nav>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Properties </a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Contact</a></li>
                        <li><a href="#"><img src={search} alt="" />  Search</a></li>
                        <button class="cart-btn"> <img src={shop_bag} alt="" />    Cart</button>
                        <button class="property-btn">Find a property</button>
                    </ul>
                </nav>
            </header>
        </>
    )
}

export default Header
