import axios from 'axios';
import { AudioDocument } from '../types/audio';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const audioApi = {
  getAudioUrl: async (language: string): Promise<string> => {
    const response = await axios.get(`${API_BASE_URL}/audio?language=${language}`);
    return response.data.url;
  },
  
  // For admin to add audio URLs (optional)
  addAudio: async (audioData: Omit<AudioDocument, '_id' | 'createdAt'>): Promise<AudioDocument> => {
    const response = await axios.post(`${API_BASE_URL}/audio`, audioData);
    return response.data;
  }
};