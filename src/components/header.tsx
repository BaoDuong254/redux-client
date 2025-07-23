import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

function Header() {
    const [mode, setMode] = useState("light");
	const [count, setCount] = useState<number>(0);
    
	const { data } = useQuery({
		queryKey: ["fetchUsers", 1],
		queryFn: (): Promise<any[]> =>
			fetch(
				`http://localhost:8000/users?_page=${1}&_limit=${3}`
			).then((res) => {
				const totalItems = +(res.headers.get("X-Total-Count") ?? 0);
				setCount(totalItems);
				return res.json();
			}),
	});

	useEffect(() => {
		const body = document.querySelector("body");
		if (body) body.setAttribute("data-bs-theme", mode);
	}, [mode]);

	return (
		<Navbar className="bg-body-tertiary" data-bs-theme={mode}>
			<Container>
				<Navbar.Brand href="#home">
					React Tanstack Query {count} Users
				</Navbar.Brand>
				<Navbar.Toggle />
				<Navbar.Collapse className="justify-content-end">
					<Form.Check
						defaultChecked={mode === "light" ? false : true}
						onChange={(e) => {
							setMode(
								e.target.checked === true ? "dark" : "light"
							);
						}}
						type="switch"
						id="custom-switch"
						label={
							mode === "light" ? (
								<Navbar.Text>Light mode</Navbar.Text>
							) : (
								<Navbar.Text>Dark mode</Navbar.Text>
							)
						}
					/>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Header;
