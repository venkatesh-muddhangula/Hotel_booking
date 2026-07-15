import api from './api';

const hotelService = {
  async getAll(params = {}) {
    const response = await api.get('/hotels', { params });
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
  },

  async uploadImages(hotelId, files) {
    const formData = new FormData();
    files.forEach(file => formData.append('images', file));
    const response = await api.post(`/hotels/${hotelId}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  async getImages(hotelId) {
    const response = await api.get(`/hotels/${hotelId}/images`);
    return response.data;
  },

  async deleteImage(hotelId, imageId) {
    const response = await api.delete(`/hotels/${hotelId}/images/${imageId}`);
    return response.data;
  },

  async setPrimaryImage(hotelId, imageId) {
    const response = await api.patch(`/hotels/${hotelId}/images/${imageId}/primary`);
    return response.data;
  }
};

export default hotelService;
