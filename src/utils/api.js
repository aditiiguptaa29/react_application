import axios from 'axios';

export const fetchMockTodos = async (limit = 10) => {
  const resp = await axios.get(`https://jsonplaceholder.typicode.com/todos?_limit=${limit}`);
  return resp.data;
};
