import axiosInstance from './axiosInstance';


export const createUser = async (userData) => {
  try {
    const response = await axiosInstance.post('/user/register', userData);
    return response.data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const logInUser = async (credentials) => {
  try {
    const response = await axiosInstance.post('/user/login', credentials);
    return response.data;
  } catch (error) {
    console.error('Error logging in user:', error);
    throw error;
  }
};

export const logOutUser = async () => {
  try {
    // Backend controller POST/GET jo bhi expect kar raha ho (mostly POST)
    const response = await axiosInstance.post('/user/logout');
    return response.data;
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }


};

export const updatePassword = async (passwordData) => {
  try {
    const response = await axiosInstance.patch('/user/change-password', passwordData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const currentUser = async () => {
  try {
    const response = await axiosInstance.get('/user/current');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateAccountDetails = async (updateData) => {
  try {
    const response = await axiosInstance.patch('/user/update-account', updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateAvatar = async (avatarData) => {
  try {
    const response = await axiosInstance.patch('/user/avatar', avatarData);
    return response.data;
  }
  catch (error) {
    throw error;
  }
};

export const updateCoverImage = async (coverImageData) => {
  try {
    const response = await axiosInstance.patch('/user/cover-image', coverImageData  );
    return response.data;
  }
  catch (error) {
    throw error;
  }
};

export const userChannelProfile = async (userId) => {
  try {
    const response = await axiosInstance.get(`/user/c/${userId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const watchHistory = async () => {
  try {
    const response = await axiosInstance.get('/user/watch-history');
    return response.data;
  }
  catch (error) {
    throw error;
  }
};






