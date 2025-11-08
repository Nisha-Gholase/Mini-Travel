import { useState } from "react";
import data from "./TravelsData"
import TourList from "./TourList"

function App() {
	const [tours, setTours] = useState(data);

	function deleteTour(id) {
		const updatedTours = tours.filter((tour) => tour.id !== id);
		setTours(updatedTours);
	}

	return (
		<div className="App">
			<h1>🌍 Mini Travel Guide</h1>
			{tours.length > 0 ? (
				<TourList tours={tours} deleteTour={deleteTour} />
			) : (
				<div>
					<h2>Tours Left</h2>
					<button onClick={() => setTours(data)}>Refresh</button>
				</div>
			)}
		</div>
	);
}

export default App;
