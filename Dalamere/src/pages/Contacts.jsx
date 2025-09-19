import React from "react"
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock } from "react-icons/fa"


const Contact = () => {
	return (
		<div className="page-container">
			{/* Page Header */}
			<div className="text-center mb-12">
				<h1 className="text-4xl font-bold text-farm-brown mb-4">
					Contact Us
				</h1>
				<p className="text-xl text-gray-600 max-w-3xl mx-auto">
					We're here to help with all your livestock and animal feed
					needs. Reach out to us today!
				</p>
			</div>

			{/* Contact Information */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 text-center">
				<div>
					<h2 className="text-2xl font-bold text-farm-brown mb-6">
						Get In Touch
					</h2>

					<div className="bg-white p-6 rounded-lg shadow-md mb-8">
						<div className="flex items-start mb-6">
							<div className="bg-farm-green-light h-10 w-10 rounded-full flex items-center justify-center mr-4 mt-1">
								<FaPhone className="text-white" />
							</div>
							<div>
								<h3 className="text-lg font-bold text-farm-brown mb-1">
									Phone/WhatsApp
								</h3>
								<p className="text-gray-700 mb-1">
									Call or text us for immediate assistance.
								</p>
								<a
									href="tel:0755803749"
									className="text-farm-green font-bold hover:underline"
								>
									0755803749
								</a>
							</div>
						</div>

						<div className="flex items-start mb-6">
							<div className="bg-farm-green-light h-10 w-10 rounded-full flex items-center justify-center mr-4 mt-1">
								<FaMapMarkerAlt className="text-white" />
							</div>
							<div>
								<h3 className="text-lg font-bold text-farm-brown mb-1">
									Location
								</h3>
								<p className="text-gray-700">
									Delamare Farm, Naivasha County
								</p>
								<p className="text-gray-700">
									15km from Naivasha Town
								</p>
							</div>
						</div>

						<div className="flex items-start">
							<div className="bg-farm-green-light h-10 w-10 rounded-full flex items-center justify-center mr-4 mt-1">
								<FaClock className="text-white" />
							</div>
							<div>
								<h3 className="text-lg font-bold text-farm-brown mb-1">
									Business Hours
								</h3>
								<p className="text-gray-700">
									Monday to Saturday: 8:00 AM - 6:00 PM
								</p>
								<p className="text-gray-700">
									Sunday: 9:00 AM - 4:00 PM
								</p>
							</div>
						</div>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-brown mb-4">
							Free Delivery Service
						</h3>
						<p className="text-gray-700 mb-4">
							We offer free delivery within 24 hours to locations
							across Kenya. Contact us to arrange delivery of your
							livestock or animal feeds.
						</p>
						<a
							href="https://wa.me/254755803749"
							className="flex items-center bg-green-600 text-white hover:bg-green-700 transition-colors rounded-md py-2 px-4 w-max"
						>
							<FaWhatsapp className="mr-2 text-lg" />
							WhatsApp Us for Delivery
						</a>
					</div>
				</div>
			</div>

			{/* FAQ Section */}
			<div className="mb-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-6 text-center">
					Frequently Asked Questions
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-green mb-2">
							Do you offer delivery services?
						</h3>
						<p className="text-gray-700">
							Yes, we offer free delivery within 24 hours to
							locations across Kenya for all our livestock and
							animal feeds.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-green mb-2">
							Can I visit the farm before purchasing?
						</h3>
						<p className="text-gray-700">
							Yes, you're welcome to visit our farm in Naivasha to
							see our livestock and operations. Please call ahead
							to schedule a visit.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-green mb-2">
							Do you provide support after purchase?
						</h3>
						<p className="text-gray-700">
							Yes, we provide ongoing support including care
							guidelines and advice to ensure your livestock
							thrive. We also offer a guidebook for new farmers.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-green mb-2">
							What payment methods do you accept?
						</h3>
						<p className="text-gray-700">
							We accept M-Pesa, bank transfers, and cash payments.
							For large purchases, we can discuss payment plans.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-green mb-2">
							Do you offer bulk discounts?
						</h3>
						<p className="text-gray-700">
							Yes, we offer special pricing for bulk orders of
							animal feeds and for multiple livestock purchases.
							Contact us for a customized quote.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-lg font-bold text-farm-green mb-2">
							Do you offer veterinary services?
						</h3>
						<p className="text-gray-700">
							While we don't provide direct veterinary services,
							we can recommend trusted veterinarians in various
							regions and offer basic health management guidance.
						</p>
					</div>
				</div>
			</div>

			{/* CTA */}
			<div className="bg-farm-brown text-white p-8 rounded-lg text-center">
				<h2 className="text-2xl font-bold mb-4">
					Ready to Get Started?
				</h2>
				<p className="text-lg mb-6">
					Contact us today to discuss your livestock and animal feed
					needs. Free delivery within 24 hours!
				</p>
				<a
					href="tel:0755803749"
					className="bg-white text-farm-brown font-medium py-3 px-8 rounded-md hover:bg-gray-100 transition-all duration-300 inline-block"
				>
					Call: 0755803749
				</a>
			</div>
		</div>
	)
}

export default Contact;
