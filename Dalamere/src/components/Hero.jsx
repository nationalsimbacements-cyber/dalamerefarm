import React from "react"
import { Link } from "react-router-dom";
import dalamere from "../assets/dalamere.jpg";
import dalamereOpen from "../assets/dalamere-open.jpg";

const Hero = () => {
	return (
		<div className="relative bg-gray-900 text-white">
			{/* Background Image with Overlay */}
			<div
				className="absolute inset-0 bg-cover bg-center z-0"
				style={{
					backgroundImage: `url(${dalamere})`,
					backgroundAttachment: "fixed",
					opacity: 0.05,
				}}
			>
				<div className="absolute inset-0 bg-black opacity-60"></div>
			</div>

			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32">
				<div className="max-w-3xl">
					<h1 className="text-4xl md:text-5xl font-bold mb-6">
						Premium Livestock & Quality Animal Feeds
					</h1>
					<p className="text-xl mb-8">
						Delamare Kilimo Farm: Your trusted source for
						high-quality livestock and agricultural products in
						Naivasha, Kenya.
					</p>
					<div className="flex flex-wrap gap-4">
						<Link to="/livestock" className="btn-primary">
							Explore Livestock
						</Link>
						<Link to="/contact" className="btn-secondary">
							Contact Us
						</Link>
					</div>

					<div className="hidden lg:block w-[350px] absolute right-4 top-20 opacity-50 ">
						<img src={dalamereOpen} alt="" className="w-full border-0 rounded-lg" />
					</div>
				</div>
			</div>
		</div>
	)
}

export default Hero
