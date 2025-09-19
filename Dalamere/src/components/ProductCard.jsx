import React from "react"
import { FaPhone } from "react-icons/fa"

const ProductCard = ({ title, image, price, description, features }) => {
	return (
		<div className="bg-white  rounded-lg shadow-md overflow-hidden transition-transform hover:scale-[1.02] duration-300">
			<div
				className="max-w-sm h-[384px] overflow-hidden"	
			>
				<img src={image} alt=""
					className="w-full h-full"
				/>
			</div>
			
			<div className="p-6">
				<h3 className="text-xl font-bold text-farm-brown mb-2">
					{title}
				</h3>

				{price && (
					<p className="text-farm-green font-bold mb-3">
						KSh {price}
					</p>
				)}

				<p className="text-gray-700 mb-4">{description}</p>

				{features && features.length > 0 && (
					<ul className="mb-4 text-gray-700">
						{features.map((feature, index) => (
							<li key={index} className="flex items-start mb-1">
								<span className="text-farm-green mr-2">✓</span>
								{feature}
							</li>
						))}
					</ul>
				)}

				<a
					href="tel:0755803749"
					className="flex items-center justify-center w-full btn-primary mt-2"
				>
					<FaPhone className="mr-2" /> Contact For Order
				</a>
			</div>
		</div>
	)
}

export default ProductCard
