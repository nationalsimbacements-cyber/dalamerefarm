import React from "react"
import ProductCard from "../components/ProductCard"
import { feedsData } from "../utils/data"

const AnimalFeeds = () => {
	return (
		<div className="page-container">
			{/* Page Header */}
			<div className="text-center mb-12">
				<h1 className="text-4xl font-bold text-farm-brown mb-4">
					Premium Animal Feeds
				</h1>
				<p className="text-xl text-gray-600 max-w-3xl mx-auto">
					High-quality feeds to keep your livestock healthy and
					productive.
				</p>
			</div>

			{/* Feeds Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
				{feedsData.map((feed) => (
					<ProductCard key={feed.id} {...feed} />
				))}
			</div>

			{/* Feed Information Section */}
			<div className="bg-farm-beige p-8 rounded-lg mb-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-6">
					About Our Animal Feeds
				</h2>
				<p className="text-gray-700 mb-6">
					At Delamare Kilimo Farm, we produce and supply high-quality
					animal feeds to help maximize your livestock's health and
					productivity. All our feeds are grown in optimal conditions
					and harvested at peak nutritional value.
				</p>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<div>
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Boma Rhodes
						</h3>
						<p className="text-gray-700 mb-2">
							Boma Rhodes is a high-quality grass hay suitable for
							feeding cattle, sheep, goats, and other livestock.
							It provides excellent roughage and nutrients for
							optimal rumen function.
						</p>
						<p className="text-gray-700">
							Available as baled hay (18kg per bale) or as seeds
							(450 KSh per kg) for establishing your own pasture.
						</p>
					</div>

					<div>
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Lucerne (Alfalfa)
						</h3>
						<p className="text-gray-700 mb-2">
							Lucerne is a premium legume hay with high protein
							content, making it ideal for dairy animals and
							young, growing livestock. It enhances milk
							production and supports healthy growth.
						</p>
						<p className="text-gray-700">
							Available as baled hay (23kg per bale) or as seeds
							(1,000 KSh per kg) for growing your own high-protein
							fodder.
						</p>
					</div>
				</div>

				<div className="mt-8">
					<h3 className="text-xl font-bold text-farm-green mb-3">
						Barley Feed
					</h3>
					<p className="text-gray-700">
						Our barley feed (15kg per piece) is an excellent energy
						source for livestock, supporting weight gain and overall
						health. It's particularly valuable during dry seasons
						when pasture quality declines.
					</p>
				</div>
			</div>

			{/* Feeding Guidelines */}
			<div>
				<h2 className="text-2xl font-bold text-farm-brown mb-6">
					Feeding Guidelines
				</h2>

				<div className="bg-white p-6 rounded-lg shadow-md mb-8">
					<h3 className="text-xl font-bold text-farm-green mb-3">
						Dairy Cows
					</h3>
					<p className="text-gray-700 mb-4">
						Optimal feeding practices for maximum milk production
						and cow health:
					</p>
					<ul className="list-disc pl-5 text-gray-700">
						<li>
							Provide 2-3kg of Lucerne hay daily for high protein
							intake
						</li>
						<li>
							Supplement with 5-8kg Boma Rhodes hay for fiber and
							roughage
						</li>
						<li>
							Add 2-3kg of barley feed for energy, especially for
							high producers
						</li>
						<li>Ensure constant access to clean, fresh water</li>
						<li>
							Adjust quantities based on milk production, body
							condition, and pregnancy status
						</li>
					</ul>
				</div>

				<div className="bg-white p-6 rounded-lg shadow-md mb-8">
					<h3 className="text-xl font-bold text-farm-green mb-3">
						Dairy Goats
					</h3>
					<p className="text-gray-700 mb-4">
						Recommended feeding regimen for optimal goat health and
						milk production:
					</p>
					<ul className="list-disc pl-5 text-gray-700">
						<li>
							Provide 0.5-1kg of Lucerne hay daily for protein
						</li>
						<li>Supplement with 1-2kg Boma Rhodes hay for fiber</li>
						<li>Add 0.3-0.5kg of barley feed for lactating does</li>
						<li>Ensure constant access to clean, fresh water</li>
						<li>
							Provide mineral licks for essential micronutrients
						</li>
					</ul>
				</div>

				<div className="bg-white p-6 rounded-lg shadow-md">
					<h3 className="text-xl font-bold text-farm-green mb-3">
						Sheep
					</h3>
					<p className="text-gray-700 mb-4">
						Proper feeding practices for healthy sheep and optimal
						growth:
					</p>
					<ul className="list-disc pl-5 text-gray-700">
						<li>
							Provide 1-2kg of Boma Rhodes hay daily as the
							primary roughage
						</li>
						<li>
							Add 0.2-0.5kg of Lucerne hay for pregnant and
							lactating ewes
						</li>
						<li>
							Supplement with 0.2-0.3kg of barley feed during
							breeding season and late pregnancy
						</li>
						<li>Ensure constant access to clean, fresh water</li>
						<li>
							Provide mineral supplements designed specifically
							for sheep
						</li>
					</ul>
				</div>
			</div>

			{/* Feed Storage Tips */}
			<div className="mt-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-6">
					Feed Storage Tips
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Hay Storage
						</h3>
						<p className="text-gray-700 mb-4">
							Proper hay storage preserves nutritional value and
							prevents waste:
						</p>
						<ul className="list-disc pl-5 text-gray-700">
							<li>
								Store in a dry, covered area with good
								ventilation
							</li>
							<li>
								Keep hay off the ground using pallets or a
								raised platform
							</li>
							<li>Stack bales to allow air circulation</li>
							<li>
								Protect from rain, direct sunlight, and pests
							</li>
							<li>
								Use oldest hay first (first in, first out
								principle)
							</li>
						</ul>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Seed Storage
						</h3>
						<p className="text-gray-700 mb-4">
							Proper seed storage maintains viability and
							germination rates:
						</p>
						<ul className="list-disc pl-5 text-gray-700">
							<li>
								Store in a cool, dry place with stable
								temperature
							</li>
							<li>
								Keep in airtight containers to prevent moisture
							</li>
							<li>
								Label clearly with seed type and purchase date
							</li>
							<li>Protect from pests and rodents</li>
							<li>
								Check periodically for signs of moisture or
								pests
							</li>
						</ul>
					</div>
				</div>
			</div>

			{/* Order Information */}
			<div className="mt-16 bg-farm-green text-white p-8 rounded-lg text-center">
				<h2 className="text-2xl font-bold mb-4">
					Order in Bulk and Save
				</h2>
				<p className="text-lg mb-6">
					We offer special pricing for bulk orders of all our animal
					feeds. Contact us to discuss your specific requirements and
					receive a personalized quote.
				</p>
				<a
					href="tel:0755803749"
					className="bg-white text-farm-green font-medium py-3 px-8 rounded-md hover:bg-gray-100 transition-all duration-300 inline-block"
				>
					Call: 0755803749
				</a>
			</div>
		</div>
	)
}

export default AnimalFeeds
