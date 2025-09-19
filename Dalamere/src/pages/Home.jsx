import React from "react"
import { Link } from "react-router-dom"
import { FaLeaf, FaHorse, FaSeedling, FaPhoneAlt } from "react-icons/fa"
import Hero from "../components/Hero"
import ProductCard from "../components/ProductCard"
import { livestockData, feedsData } from "../utils/data";
import dalamere from "../assets/dalamere-open.jpg"

const Home = () => {
	return (
		<div>
			<Hero />

			{/* Key Services */}
			<section className="py-16 bg-white">
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6">
					<h2 className="section-title text-center">
						Our Key Services
					</h2>
					<p className="section-subtitle text-center">
						Delamare Kilimo Farm specializes in premium livestock
						and quality animal feeds to support Kenyan farmers.
					</p>

	

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
						<div className="text-center">
							<div className="bg-farm-green-light h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
								<FaHorse className="text-white text-2xl" />
							</div>
							<h3 className="text-xl font-bold text-farm-brown mb-2">
								Premium Livestock
							</h3>
							<p className="text-gray-600">
								High-quality sheep, goats, and cows bred for
								optimal production and health.
							</p>
						</div>

						<div className="text-center">
							<div className="bg-farm-green-light h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
								<FaSeedling className="text-white text-2xl" />
							</div>
							<h3 className="text-xl font-bold text-farm-brown mb-2">
								Quality Feeds
							</h3>
							<p className="text-gray-600">
								Nutritious animal feeds including Boma Rhodes,
								Lucerne, and Barley.
							</p>
						</div>

						<div className="text-center">
							<div className="bg-farm-green-light h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
								<FaLeaf className="text-white text-2xl" />
							</div>
							<h3 className="text-xl font-bold text-farm-brown mb-3">
								Agricultural Support
							</h3>
							<p className="text-gray-600">
								Guidance and resources for new and experienced
								farmers.
							</p>
						</div>

						<div className="text-center">
							<div className="bg-farm-green-light h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
								<FaPhoneAlt className="text-white text-2xl" />
							</div>
							<h3 className="text-xl font-bold text-farm-brown mb-2">
								Free Delivery
							</h3>
							<p className="text-gray-600">
								Free delivery within 24 hours to locations
								across Kenya.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Featured Livestock */}
			<section className="py-16 bg-farm-beige">
				<div className="max-w-7xl mx-auto px-4 sm:px-6">
					<h2 className="section-title text-center">
						Featured Livestock
					</h2>
					<p className="section-subtitle text-center">
						We provide healthy, high-quality animals for breeding
						and production.
					</p>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
						<ProductCard {...livestockData.sheep[0]} />
						<ProductCard {...livestockData.goats[0]} />
						<ProductCard {...livestockData.cows[0]} />
					</div>

					<div className="text-center mt-10">
						<Link to="/livestock" className="btn-primary">
							View All Livestock
						</Link>
					</div>
				</div>
			</section>

			{/* Featured Feeds */}
			<section className="py-16 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6">
					<h2 className="section-title text-center">
						Quality Animal Feeds
					</h2>
					<p className="section-subtitle text-center">
						Nutritious feeds to keep your livestock healthy and
						productive.
					</p>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
						{feedsData.slice(0, 3).map((feed) => (
							<ProductCard key={feed.id} {...feed} />
						))}
					</div>

					<div className="text-center mt-10">
						<Link to="/animal-feeds" className="btn-primary">
							View All Feeds
						</Link>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-16 bg-farm-brown text-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Ready to Start or Upgrade Your Farm?
					</h2>
					<p className="text-xl mb-8 max-w-3xl mx-auto">
						Contact us today for the best livestock and animal
						feeds. Free delivery within 24 hours.
					</p>
					<div className="flex justify-center flex-wrap gap-4">
						<a
							href="tel:0755803749"
							className="bg-white text-farm-brown font-medium py-3 px-8 rounded-md hover:bg-gray-100 transition-all duration-300"
						>
							Call: 0755803749
						</a>
						<Link
							to="/contact"
							className="bg-farm-green text-white font-medium py-3 px-8 rounded-md hover:bg-farm-green-dark transition-all duration-300"
						>
							Contact Us
						</Link>
					</div>
				</div>
			</section>
		</div>
	)
}

export default Home
