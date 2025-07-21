import { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";

interface IUser {
	id: number;
	name: string;
	email: string;
}

function UsersTable() {
	const [users, setUsers] = useState<IUser[]>([]);

	useEffect(() => {
		const fetchUsers = async () => {
			try {
				const response = await fetch("http://localhost:8000/users");
				const data = await response.json();
				setUsers(data);
			} catch (error) {
				console.error("Error fetching users:", error);
			}
		};
		fetchUsers();
	}, []);

	return (
		<Table striped bordered hover>
			<thead>
				<tr>
					<th>ID</th>
					<th>Name</th>
					<th>Email</th>
				</tr>
			</thead>
			<tbody>
				{users?.map((user) => {
					return (
						<tr key={user.id}>
							<td>{user.id}</td>
							<td>{user.name}</td>
							<td>{user.email}</td>
						</tr>
					);
				})}
			</tbody>
		</Table>
	);
}

export default UsersTable;
