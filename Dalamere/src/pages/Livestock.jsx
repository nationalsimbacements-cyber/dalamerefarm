import React, { useState } from "react"
import ProductCard from "../components/ProductCard"
import { livestockData } from "../utils/data"

const Livestock = () => {
	const [activeCategory, setActiveCategory] = useState("all")

	const categories = [
		{ id: "all", name: "All Livestock" },
		{ id: "sheep", name: "Dorper Sheep" },
		{ id: "goats", name: "Dairy Goats" },
		{ id: "cows", name: "Pedigree Cows" },
	]

	// Get all livestock items
	const getAllLivestock = () => {
		return [
			...livestockData.sheep,
			...livestockData.goats,
			...livestockData.cows,
		]
	}

	// Get filtered livestock based on active category
	const getFilteredLivestock = () => {
		if (activeCategory === "all") {
			return getAllLivestock()
		}
		return livestockData[activeCategory] || []
	}

	const displayedLivestock = getFilteredLivestock()

	return (
		<div className="page-container">
			{/* Page Header */}
			<div className="text-center mb-12">
				<h1 className="text-4xl font-bold text-farm-brown mb-4">
					Premium Livestock
				</h1>
				<p className="text-xl text-gray-600 max-w-3xl mx-auto">
					Explore our selection of high-quality livestock bred for
					optimal health and productivity.
				</p>
			</div>

			{/* Category Filter */}
			<div className="flex flex-wrap justify-center gap-4 mb-12">
				{categories.map((category) => (
					<button
						key={category.id}
						onClick={() => setActiveCategory(category.id)}
						className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
							activeCategory === category.id
								? "bg-farm-green text-white"
								: "bg-white text-farm-green border border-farm-green hover:bg-farm-green hover:text-white"
						}`}
					>
						{category.name}
					</button>
				))}
			</div>

			{/* Livestock Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{displayedLivestock.map((item) => (
					<ProductCard key={`${item.id}-${item.title}`} {...item} />
				))}
			</div>

			{/* No Results State */}
			{displayedLivestock.length === 0 && (
				<div className="text-center py-12">
					<p className="text-xl text-gray-600">
						No livestock available in this category.
					</p>
				</div>
			)}

			{/* Livestock Info Section */}
			<div className="mt-16 bg-farm-beige p-8 rounded-lg">
				<h2 className="text-2xl font-bold text-farm-brown mb-6">
					Our Livestock Quality Promise
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<div>
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Dorper Sheep
						</h3>
						<p className="text-gray-700 mb-4">
							Our Dorper sheep are bred for their excellent meat
							quality, adaptability to various climates, and low
							maintenance requirements. We offer both breeding
							rams and ewes to help you establish or improve your
							flock.
						</p>
						<ul className="list-disc pl-5 text-gray-700">
							<li>
								Strong, healthy animals with excellent genetics
							</li>
							<li>
								Perfect for both commercial and small-scale
								farming
							</li>
							<li>Adaptable to various Kenyan climates</li>
							<li>Excellent feed conversion rate</li>
						</ul>
					</div>

					<div>
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Dairy Goats
						</h3>
						<p className="text-gray-700 mb-4">
							Our dairy goats (Toggenburg, Saanen, and Alpine
							breeds) are selected for their superior milk
							production, producing between 3-4 liters per day
							with twice-daily milking.
						</p>
						<ul className="list-disc pl-5 text-gray-700">
							<li>High milk production (3-4 liters daily)</li>
							<li>Good temperament and easy handling</li>
							<li>
								Excellent mothering ability, often producing
								twins
							</li>
							<li>Well-adapted to local conditions</li>
						</ul>
					</div>
				</div>

				<div className="mt-8">
					<h3 className="text-xl font-bold text-farm-green mb-3">
						Pedigree Cows
					</h3>
					<p className="text-gray-700 mb-4">
						Our pedigree dairy cows represent the finest genetics
						for milk production. We offer lactating mothers, in-calf
						heifers, and young calves to suit different farming
						needs and budgets.
					</p>
					<ul className="list-disc pl-5 text-gray-700">
						<li>Lactating mothers producing 21-44 liters daily</li>
						<li>
							In-calf heifers with expected production of 20-34
							liters
						</li>
						<li>Young calves from proven dairy lineage</li>
						<li>
							Complete vaccination and health records provided
						</li>
					</ul>
				</div>
			</div>

			{/* Livestock Care Guidelines */}
			<div className="mt-16">
				<h2 className="text-2xl font-bold text-farm-brown mb-6">
					Livestock Care Guidelines
				</h2>
				<p className="text-gray-700 mb-6">
					When you purchase livestock from Delamare Kilimo Farm, we
					provide comprehensive care guidelines to ensure your animals
					thrive. Here are some general recommendations:
				</p>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Housing
						</h3>
						<p className="text-gray-700">
							Provide clean, dry, well-ventilated shelter with
							adequate space. Protect animals from extreme
							weather, predators, and theft.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Feeding
						</h3>
						<p className="text-gray-700">
							Ensure access to clean water and provide balanced
							nutrition using quality feeds such as our Boma
							Rhodes hay, Lucerne, and appropriate concentrates.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Health Management
						</h3>
						<p className="text-gray-700">
							Implement regular deworming, vaccination, and health
							checks. Consult with a veterinarian to establish a
							proper healthcare schedule.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Breeding
						</h3>
						<p className="text-gray-700">
							Plan breeding carefully to optimize production and
							maintain herd health. Keep detailed records of
							breeding dates and outcomes.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Milking Hygiene
						</h3>
						<p className="text-gray-700">
							For dairy animals, maintain strict milking hygiene
							to ensure milk quality and prevent mastitis. Clean
							udders before milking and sanitize equipment
							properly.
						</p>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-md">
						<h3 className="text-xl font-bold text-farm-green mb-3">
							Record Keeping
						</h3>
						<p className="text-gray-700">
							Maintain detailed records of production, health
							treatments, breeding, and expenses to track
							performance and profitability.
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Livestock
