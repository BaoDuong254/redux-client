export const QUERY_KEY = {
	getUserPaginate: (page: number) => {
		return ["fetchUsers", page];
    },
    getAllUsers: () => {
        return ["fetchUsers"];
    }
};
