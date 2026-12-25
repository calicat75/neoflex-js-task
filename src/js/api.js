import axios from 'axios';

const apiClient = axios.create({
  timeout: 12000,
  headers: { Accept: 'application/json' },
});

export async function getData(url, params = {}, headers = {}) {
  const response = await apiClient.get(url, { params, headers });
  return response.data;
}