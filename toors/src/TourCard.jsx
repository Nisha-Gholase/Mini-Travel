import { useState } from "react";

const TourCard = ({ tour, deleteTour }) => {
	const { id, name, info, image, price } = tour;
	const [readMore, setReadMore] = useState(false);

	return (
		<div className="tour-card">
			<img src={image} alt={name} />
			<div className="tour-info">
				<h2>{name}</h2>
				<h4>₹ {price}</h4>
				<p>
					{readMore ? info : `${info.substring(0, 100)}...`}
					<button onClick={() => setReadMore(!readMore)}>
						{readMore ? "Show Less" : "Read More"}
					</button>
				</p>
				<button onClick={() => deleteTour(id)}>Not Interested</button>
			</div>
		</div>
	);
};

export default TourCard;
