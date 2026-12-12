import { Link } from "react-router-dom";

export default function Navbar(){

    return(
   
                <div className="space-x-6 font-large text-gray-900">

                    <Link to="/">Home</Link>

                    <Link to="/contact">Contact</Link>

                    <Link to="/login">Login</Link>

                </div>

    );

}