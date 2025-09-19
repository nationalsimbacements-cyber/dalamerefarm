import React, { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { FaBars, FaTimes, FaPhone } from "react-icons/fa"

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false)

	const toggleMenu = () => {
		setIsOpen(!isOpen)
	}

	const closeMenu = () => {
		setIsOpen(false)
	}

	const navLinkClasses = ({ isActive }) =>
		`block py-2 px-4 transition-colors duration-200 ${
			isActive
				? "text-farm-green font-bold"
				: "text-gray-700 hover:text-farm-green"
	}`

	return (
		<header className="bg-white shadow-sm sticky top-0 z-50">
			<div className="bg-farm-green text-white py-2">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
					<div className="text-sm font-medium">
						Naivasha County, Kenya - Premium Livestock & Feeds
					</div>
					<a
						href="tel:0755803749"
						className="flex items-center text-sm font-medium hover:text-farm-beige transition-colors"
					>
						<FaPhone className="mr-2" /> 0755803749
					</a>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
				<div className="flex justify-between items-center">
					<Link
						to="/"
						className="flex items-center space-x-2"
						onClick={closeMenu}
					>
						<span className="text-2xl font-bold text-farm-brown">
							Delamare Kilimo Farm
						</span>
					</Link>

					{/* Mobile menu button */}
					<button
						className="md:hidden text-gray-700 hover:text-farm-green"
						onClick={toggleMenu}
						aria-label="Toggle menu"
					>
						{isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
					</button>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex space-x-8">
						<NavLink to="/" className={navLinkClasses}>
							Home
						</NavLink>
						<NavLink to="/about" className={navLinkClasses}>
							About Us
						</NavLink>
						<NavLink to="/livestock" className={navLinkClasses}>
							Livestock
						</NavLink>
						<NavLink to="/animal-feeds" className={navLinkClasses}>
							Animal Feeds
						</NavLink>
						<NavLink to="/contact" className={navLinkClasses}>
							Contact
						</NavLink>
					</nav>
				</div>

				{/* Mobile Navigation */}
				{isOpen && (
					<nav className="mt-4 pb-4 md:hidden border-t border-gray-200 pt-4">
						<div className="flex flex-col space-y-3">
							<NavLink
								to="/"
								className={navLinkClasses}
								onClick={closeMenu}
							>
								Home
							</NavLink>
							<NavLink
								to="/about"
								className={navLinkClasses}
								onClick={closeMenu}
							>
								About Us
							</NavLink>
							<NavLink
								to="/livestock"
								className={navLinkClasses}
								onClick={closeMenu}
							>
								Livestock
							</NavLink>
							<NavLink
								to="/animal-feeds"
								className={navLinkClasses}
								onClick={closeMenu}
							>
								Animal Feeds
							</NavLink>
							<NavLink
								to="/contact"
								className={navLinkClasses}
								onClick={closeMenu}
							>
								Contact
							</NavLink>
						</div>
					</nav>
				)}
			</div>
		</header>
	)
}

export default Navbar
