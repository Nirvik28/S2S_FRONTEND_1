import axios from 'axios';

axios.defaults.withCredentials = true;

// Replace with your backend IPv4 or domain
export const BASE_URL = 'http://127.0.0.1:5000/api';



// Register or login
export async function apiLoginOrRegister(userData) {
  try {
    const res = await axios.post(`${BASE_URL}/auth/register`, userData);
    return res.data;
  } catch (err) {
    if (err.response && err.response.status === 409) {
      // Already registered, so login instead
      const res = await axios.post(`${BASE_URL}/auth/login`, {
        email: userData.email,
        password: userData.password
      });
      return res.data;
    }
    throw err;
  }
}

export async function apiLogout() {
  await axios.post(`${BASE_URL}/auth/logout`, {}, { withCredentials: true });
}

export async function apiGetFoodPosts() {
  const res = await axios.get(`${BASE_URL}/food`, { withCredentials: true });
  return res.data;
}

export async function apiAddFoodPost(foodData) {
  const res = await axios.post(`${BASE_URL}/food`, foodData, { withCredentials: true });
  return res.data;
}

export async function apiClaimFood(foodId) {
  const res = await axios.post(`${BASE_URL}/food/claim`, { id: foodId }, { withCredentials: true });
  return res.data;
}
