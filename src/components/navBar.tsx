import { Link } from "react-router-dom";
import logoImage from "../assets/icons8-viaplay-144.png";


const Logo = () => (
    <Link to="/" className="flex items-center gap-2" aria-label="Go to Homepage">

        <img
            src={logoImage}
            alt="MovieFinder Logo"
            className="w-8 h-8"
            style={{ height: '60px', width: '60px' }}
        />

        <p className="font-bold text-2xl  text-white ">Playify</p>

    </Link>
);

export default function Navbar() {
    return (
        <header className="">
            <nav className="container w-full mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
                <Logo />
            </nav>
        </header>
    );
}