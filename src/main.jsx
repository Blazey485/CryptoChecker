import Header from "./Components/Header.jsx";
import ReactDOM from "react-dom/client";
import React from "react";
import Body from "./Components/Body.jsx";

const AppLayout = () => {
	return (
		<div className="app">
			<Header></Header>
			<Body></Body>
		</div>
	);
};

const root = ReactDOM.createRoot(
	document.getElementById("root")
);
root.render(<AppLayout></AppLayout>);
