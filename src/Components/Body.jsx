import { useState } from "react";
import { useEffect } from "react";

const Body = () => {
	const [list, setList] = useState([]);
	const [filtered, setFiltered] = useState("");
	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		const data = await fetch(
			"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1"
		);

		const json = await data.json();

		console.log(json);

		setList(json);
		setFiltered(json);
	};

	return list.length === 0 ? (
		<h1>Loading.... Please wait....</h1>
	) : (
		<div>
			<h3>top 20 crypto</h3>

			<input
				placeholder="Search for your curency
			"
				value={filtered}
				type="text"
				onChange={(e) => {
					setFiltered(e.target.value);
				}}
			></input>

			<button
				onClick={() => {
					const searchBar = list.filter((filtered) =>
						filtered?.name
							?.toLowerCase()
							.includes(searchBar.toLowerCase())
					);

					setFiltered(searchBar);
				}}
			>
				Search
			</button>

			<div className="cryptos">
				<ul className="lists">
					<li>Rank</li>
					<li>Coin</li>
					<li>Price</li>
					<li>Last 24 Hour</li>
					<li>Market Cap</li>
					<li>Last updated </li>
				</ul>

				{list.map((coin) => (
					<ul
						className="lists"
						key={coin.id}
					>
						<li>{coin.market_cap_rank}</li>
						<li>
							<img
								src={coin.image}
								alt={coin.name}
								width="20"
								height="20"
								style={{ marginRight: "8px" }}
							/>
							{coin.name}
						</li>
						<li>{coin.current_price}</li>
						<li>{coin.price_change_percentage_24h}</li>
						<li>{coin.market_cap_change_24h}</li>
						<li>{coin.last_updated}</li>
					</ul>
				))}
			</div>
		</div>
	);
};

export default Body;
