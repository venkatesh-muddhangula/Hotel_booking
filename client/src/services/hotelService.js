import api from './api';

const hotelService = {
  async getAll() {
    const response = await api.get('/hotels');
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`/hotels/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await api.post('/hotels', data);
    return response.data;
  },

  async update(id, data) {
    const response = await api.put(`/hotels/${id}`, data);
    return response.data;
  },

  async remove(id) {
    const response = await api.delete(`/hotels/${id}`);
    return response.data;
  }
};

export default hotelService;
