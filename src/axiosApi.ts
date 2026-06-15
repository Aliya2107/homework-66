import axios from 'axios';

const axiosApi = axios.create({
  baseURL: 'https://homework-66-66b9a-default-rtdb.europe-west1.firebasedatabase.app/',
});

export default axiosApi;