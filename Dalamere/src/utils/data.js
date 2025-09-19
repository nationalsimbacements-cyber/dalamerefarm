// Livestock Data
import dorper from "../assets/droppers.jpg"
import pregnantdorper from "../assets/pregnant-dorper.jpg"
import toggenburg from "../assets/toggenburg.jpg"
import saanen from "../assets/sasanen.jpg"
import alpine from "../assets/alpine.jpg"
import pedigree from "../assets/pedigree.jpg"
import incalfpedigree from "../assets/incalf-pedigree.jpg"
import pedigreecalf from "../assets/pedigree-calf.jpg"

import bomaseeds from "../assets/boma-rhodes.jpg"
import lucerneBales from "../assets/lucerne-bales.jpg"
import lucerneSeeds from "../assets/lucerne-seeds.jpg"
import bomaBales from "../assets/boma-bales.jpg"
import barleyFeeds from "../assets/barley-feed.jpg"


export const livestockData = {
	sheep: [
		{
			id: 1,
			title: "Premium Dorper Ram",
			image: dorper,
			price: "10,500",
			description:
				"Strong, healthy male Dorper sheep, 10 months old. Perfect for breeding or grazing.",
			features: [
				"10 months old",
				"Strong build and health",
				"Excellent for breeding programs",
				"Delivery available",
			],
		},
		{
			id: 2,
			title: "Pregnant Dorper Ewe",
			image: pregnantdorper,
			price: "12,000",
			description:
				"Ready and pregnant female Dorper sheep of exceptional quality. Ideal for expanding your flock.",
			features: [
				"Pregnant and ready",
				"Exceptional quality",
				"Proven breeding history",
				"Delivery available",
			],
		},
	],
	goats: [
		{
			id: 1,
			title: "Toggenburg Dairy Goat",
			image: toggenburg,
			price: "7,000 - 18,000",
			description:
				"High-quality milk production Toggenburg goat producing 3-4 liters per day.",
			features: [
				"Produces 3-4 liters daily",
				"Morning and evening milking",
				"Often produces twins",
				"Free guidebook for new farmers",
			],
		},
		{
			id: 2,
			title: "Saanen Dairy Goat",
			image: saanen,
			price: "7,000 - 18,000",
			description:
				"Premium Saanen dairy goat known for high milk production and gentle temperament.",
			features: [
				"High milk production breed",
				"3-4 liters daily output",
				"Excellent temperament",
				"Free delivery within 24 hours",
			],
		},
		{
			id: 3,
			title: "Alpine Dairy Goat",
			image: alpine,
			price: "7,000 - 18,000",
			description:
				"Hardy Alpine dairy goat with consistent milk production and adaptability.",
			features: [
				"Consistent milk producer",
				"Adaptable to various climates",
				"Good for family farms",
				"Training support available",
			],
		},
	],
	cows: [
		{
			id: 1,
			title: "Lactating Pedigree Cow",
			image: pedigree,
			price: "70,000 - 200,000",
			description:
				"Pedigree lactating cow producing 21-44 liters of milk per day. Top quality dairy producer.",
			features: [
				"21-44 liters daily production",
				"Pedigree genetics",
				"Healthy and vaccinated",
				"Training on care provided",
			],
		},
		{
			id: 2,
			title: "In-Calf Pedigree Heifer",
			image: incalfpedigree,
			price: "50,000 - 130,000",
			description:
				"Premium in-calf pedigree heifer with expected milk production of 20-34 liters per day.",
			features: [
				"Expected production: 20-34 liters daily",
				"Quality pedigree lineage",
				"Veterinary records available",
				"Support and guidance provided",
			],
		},
		{
			id: 3,
			title: "Pedigree Calf",
			image: pedigreecalf,
			price: "10,000 - 30,000",
			description:
				"Young pedigree calf aged 3-15 months from quality dairy lineage. Perfect start for dairy farming.",
			features: [
				"Age: 3-15 months",
				"Quality dairy genetics",
				"Proper vaccination history",
				"Care guidance included",
			],
		},
	],
}

// Animal Feeds Data
export const feedsData = [
	{
		id: 1,
		title: "Boma Rhodes Seeds",
		image: bomaseeds,
		price: "450 per kg",
		description:
			"High-quality Boma Rhodes seeds for pasture establishment. Excellent for livestock grazing.",
		features: [
			"Premium quality seeds",
			"High germination rate",
			"Drought resistant",
			"Suitable for various soil types",
		],
	},
	{
		id: 2,
		title: "Lucerne Bales",
		image: lucerneBales,
		price: "300 per bale",
		description:
			"Nutrient-rich Lucerne bales (23kg each) ideal for dairy animals and high-production livestock.",
		features: [
			"23kg per bale",
			"High protein content",
			"Excellent for dairy production",
			"Quality guaranteed",
		],
	},
	{
		id: 3,
		title: "Lucerne Seeds",
		image: lucerneSeeds,
		price: "1,000 per kg",
		description:
			"Premium Lucerne seeds for establishing your own high-quality fodder production.",
		features: [
			"Superior germination rate",
			"Drought tolerant variety",
			"High yield potential",
			"Growing guidelines included",
		],
	},
	{
		id: 4,
		title: "Boma Rhodes Bales",
		image: bomaBales,
		price: "200 per bale",
		description:
			"Quality Boma Rhodes hay bales (18kg each) perfect for feeding cattle, sheep, and goats.",
		features: [
			"18kg per bale",
			"Excellent nutritional value",
			"Clean and well-dried",
			"Bulk discounts available",
		],
	},
	{
		id: 5,
		title: "Barley Feed",
		image: barleyFeeds,
		price: "100 per piece",
		description:
			"Nutritious barley feed (15kg per piece) - excellent energy source for livestock supplementation.",
		features: [
			"15kg per piece",
			"High energy content",
			"Great for weight gain",
			"Balanced nutrition",
		],
	},
]
