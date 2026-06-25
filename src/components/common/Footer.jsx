import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
            <footer className="bg-neutral-primary-soft rounded-base shadow-xs  m-4">
                <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
                    <span className="text-sm text-body sm:text-center">
                        © 2026{" "}
                        <a href="https://flowbite.com/" className="hover:underline">
                            Flowbite™
                        </a>
                        . All Rights Reserved.
                    </span>
                    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
                         <li>
                            <Link to={"/"} className="hover:underline me-4 md:me-6">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to={"/cart"} className="hover:underline me-4 md:me-6">
                                Cart
                            </Link>
                        </li>
                        
                       
                    </ul>
                </div>
            </footer>

        </>
    )
}
