import Navbar from "./components/Navbar";
import About from "./pages/About";
import AnimalFeeds from "./pages/AnimalFeeds";
import Contact from "./pages/Contacts";
import Home from "./pages/Home";
import Livestock from "./pages/Livestock";
import { Route , Routes } from "react-router-dom";

function App() {

  return (
		<div className="flex flex-col min-h-screen">
			<Navbar />
			<main className="flex-grow">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/about" element={<About />} />
					<Route path="/livestock" element={<Livestock />} />
					<Route path="/animal-feeds" element={<AnimalFeeds />} />
					<Route path="/contact" element={<Contact />} />
				</Routes>
			</main>
		</div>
  )
}

export default App
