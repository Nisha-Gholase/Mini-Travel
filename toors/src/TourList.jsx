import TourCard from "./TourCard";

const TourList = ({ tours, deleteTour }) => {
	return (
		<div className="tour-list">
			{tours.map((tour) => (
				<TourCard key={tour.id} tour={tour} deleteTour={deleteTour} />
			))}
		</div>
	);
};

export default TourList;
