import { NavLink } from "react-router";
function Header() {
    return ( 
        <header className="w-full bg-gray-200 p-4 sticky top-0">
            <nav className="flex">
                <div className="w-1/3 text-left px-4">
                    <NavLink to="/">Home</NavLink>
                </div>
                <div className="w-1/3 text-left px-4">
                    <NavLink to="/product">Product</NavLink>
                </div>
                <div className="w-1/3 text-left px-4">
                    <NavLink to="contact">Contact</NavLink>
                </div>
            </nav>
        </header>
     );
}

export default Header;