import React from "react"
import { Link } from "react-router-dom"

const About = () => {
	return (
		<div className="page-container">
			{/* Page Header */}
			<div className="text-center mb-12">
				<h1 className="text-4xl font-bold text-farm-brown mb-4">
					About Delamare Kilimo Farm
				</h1>
				<p className="text-xl text-gray-600 max-w-3xl mx-auto">
					Your trusted partner for premium livestock and quality
					animal feeds in Kenya.
				</p>
			</div>

			{/* Main Content */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
				<div>
					<h2 className="text-2xl font-bold text-farm-brown mb-4">
						Our Story
					</h2>
					<p className="text-gray-700 mb-4">
						Delamare Kilimo Farm was established with a vision to
						provide Kenyan farmers with access to premium livestock
						and quality agricultural products. Located in Naivasha
						County, our farm has grown to become a trusted name in
						Kenya's agricultural sector.
					</p>
					<p className="text-gray-700 mb-4">
						We specialize in breeding high-quality Dorper sheep,
						dairy goats, and pedigree cows. Our animals are
						carefully selected and bred for optimal health,
						productivity, and adaptability to local conditions.
					</p>
					<p className="text-gray-700">
						In addition to livestock, we produce and supply premium
						animal feeds including Boma Rhodes, Lucerne, and Barley
						to ensure your animals receive the best nutrition for
						maximum productivity.
					</p>
				</div>

				<div className="rounded-lg overflow-hidden shadow-md">
					<img
						src="https://images.pexels.com/photos/235725/pexels-photo-235725.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
						alt="Delamare Farm"
						className="w-full h-auto"
					/>
				</div>
			</div>

			{/* Our Mission */}
			<div className="bg-farm-beige p-8 rounded-lg mb-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-4 text-center">
					Our Mission
				</h2>
				<p className="text-gray-700 text-center text-lg max-w-3xl mx-auto">
					To empower Kenyan farmers with high-quality livestock,
					premium feeds, and agricultural knowledge, contributing to
					sustainable farming practices and improved livelihoods
					across the country.
				</p>
			</div>

			{/* Why Choose Us */}
			<div className="mb-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-6 text-center">
					Why Choose Delamare Kilimo Farm
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Quality Assurance
						</h3>
						<p className="text-gray-700">
							We maintain the highest standards in breeding and
							feeding our animals, ensuring you receive healthy,
							productive livestock.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Expert Guidance
						</h3>
						<p className="text-gray-700">
							Our team provides comprehensive guidance on animal
							care, feeding, and management to ensure your farming
							success.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Free Delivery
						</h3>
						<p className="text-gray-700">
							We offer free delivery within 24 hours, bringing
							your purchases directly to your farm or residence.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Premium Breeds
						</h3>
						<p className="text-gray-700">
							Our livestock includes carefully selected Dorper
							sheep, dairy goats (Toggenburg, Saanen, Alpine), and
							pedigree cows.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Quality Feeds
						</h3>
						<p className="text-gray-700">
							We produce nutritious, high-quality animal feeds
							including Boma Rhodes, Lucerne, and Barley for
							optimal animal health.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Customer Support
						</h3>
						<p className="text-gray-700">
							We provide ongoing support and advice to help you
							succeed in your farming endeavors.
						</p>
					</div>
				</div>
			</div>

			{/* Location */}
			<div className="mb-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-6 text-center">
					Our Location
				</h2>

				<div className="bg-white p-6 rounded-lg shadow-md">
					<p className="text-gray-700 text-center mb-4">
						Delamare Kilimo Farm is strategically located in
						Naivasha County, approximately 15 kilometers from
						Naivasha Town. Our location offers ideal conditions for
						livestock breeding and feed production.
					</p>
					{/* <div className="aspect-w-16 aspect-h-9">
						<div className="w-full h-96 rounded-lg overflow-hidden">
							<div className="w-full h-full bg-gray-200 flex items-center justify-center">
								<p className="text-gray-500 text-lg">
									Map of Delamare Farm, Naivasha County
								</p>
							</div>
						</div>
					</div> */}
				</div>
			</div>

			{/* CTA */}
			<div className="bg-farm-green text-white p-8 rounded-lg text-center">
				<h2 className="text-2xl font-bold mb-4">
					Ready to Partner with Us?
				</h2>
				<p className="text-lg mb-6">
					Contact us today to discuss your livestock and animal feed
					needs. We're here to help you succeed!
				</p>
				<div className="flex justify-center flex-wrap gap-4">
					<a
						href="tel:0755803749"
						className="bg-white text-farm-green font-medium py-2 px-6 rounded-md hover:bg-gray-100 transition-all duration-300"
					>
						Call: 0755803749
					</a>
					<Link
						to="/contact"
						className="bg-farm-brown text-white font-medium py-2 px-6 rounded-md hover:bg-farm-brown-dark transition-all duration-300"
					>
						Contact Us
					</Link>
				</div>
			</div>
		</div>
	)
}

export default About
