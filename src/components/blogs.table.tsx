import Table from "react-bootstrap/Table";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import BlogCreateModal from "./modal/blog.create.modal";
import BlogEditModal from "./modal/blog.edit.modal";
import BlogDeleteModal from "./modal/blog.delete.modal";

function BlogsTable() {
	const [isOpenCreateModal, setIsOpenCreateModal] = useState<boolean>(false);

	const [isOpenUpdateModal, setIsOpenUpdateModal] = useState<boolean>(false);
	const [dataBlog, setDataBlog] = useState({});

	const [isOpenDeleteModal, setIsOpenDeleteModal] = useState<boolean>(false);
	const blogs = [
		{
			title: "Harry Potter and the Philosopher's Stone",
			author: "J.K. Rowling",
			content:
				"Harry Potter and the Philosopher's Stone is a fantasy novel written by British author J.K. Rowling. It is the first book in the Harry Potter series and follows the journey of a young wizard, Harry Potter, as he discovers his magical heritage and attends Hogwarts School of Witchcraft and Wizardry.",
			id: 1,
		},
		{
			id: 2,
			title: "The Hobbit",
			author: "J.R.R. Tolkien",
			content:
				"The Hobbit is a fantasy novel by J.R.R. Tolkien, published in 1937. It follows the adventures of Bilbo Baggins, a hobbit who is reluctantly drawn into an epic quest to help a group of dwarves reclaim their homeland from the dragon Smaug.",
		},
		{
			id: 3,
			title: "To Kill a Mockingbird",
			author: "Harper Lee",
			content:
				"To Kill a Mockingbird is a novel by Harper Lee published in 1960. It is set in the American South during the 1930s and deals with serious issues such as racial injustice and moral growth through the eyes of young Scout Finch.",
		},
		{
			id: 4,
			title: "1984",
			author: "George Orwell",
			content:
				"1984 is a dystopian novel by George Orwell, published in 1949. It explores themes of totalitarianism, surveillance, and individuality through the story of Winston Smith, who lives under the oppressive regime of Big Brother.",
		},
		{
			id: 5,
			title: "Pride and Prejudice",
			author: "Jane Austen",
			content:
				"Pride and Prejudice is a romantic novel by Jane Austen, published in 1813. It follows the life of Elizabeth Bennet as she navigates issues of class, marriage, and morality in early 19th-century England.",
		},
	];

	const handleEditBlog = (blog: any) => {
		setDataBlog(blog);
		setIsOpenUpdateModal(true);
	};

	const handleDelete = (blog: any) => {
		setDataBlog(blog);
		setIsOpenDeleteModal(true);
	};

	return (
		<>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					margin: "15px 0",
				}}>
				<h4>Table Blogs</h4>
				<Button
					variant="primary"
					onClick={() => setIsOpenCreateModal(true)}>
					Add New
				</Button>
			</div>
			<Table striped bordered hover>
				<thead>
					<tr>
						<th>Id</th>
						<th>Title</th>
						<th>Author</th>
						<th>Content</th>
					</tr>
				</thead>
				<tbody>
					{blogs?.map((blog) => {
						return (
							<tr key={blog.id}>
								<td>{blog.id}</td>
								<td>{blog.title}</td>
								<td>{blog.author}</td>
								<td>{blog.content}</td>

								<td>
									<Button
										variant="warning"
										onClick={() => handleEditBlog(blog)}
										className="mb-3">
										Edit
									</Button>
									&nbsp;&nbsp;&nbsp;
									<Button
										variant="danger"
										onClick={() => handleDelete(blog)}>
										Delete
									</Button>
								</td>
							</tr>
						);
					})}
				</tbody>
			</Table>

			<BlogCreateModal
				isOpenCreateModal={isOpenCreateModal}
				setIsOpenCreateModal={setIsOpenCreateModal}
			/>

			<BlogEditModal
				isOpenUpdateModal={isOpenUpdateModal}
				setIsOpenUpdateModal={setIsOpenUpdateModal}
				dataBlog={dataBlog}
			/>

			<BlogDeleteModal
				dataBlog={dataBlog}
				isOpenDeleteModal={isOpenDeleteModal}
				setIsOpenDeleteModal={setIsOpenDeleteModal}
			/>
		</>
	);
}

export default BlogsTable;
