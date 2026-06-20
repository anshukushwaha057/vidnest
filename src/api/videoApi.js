import axiosInstance from "./axiosInstance";

export const getAllVideos = async () => {
  try {
    const response = await axiosInstance.get('/videos');
    return response.data;
  } catch (error) {
    console.error("Error fetching all videos:", error);
    throw error;
  } 
};

export const uploadVideo = async (videoData) => {
  try {
    const response = await axiosInstance.post('/videos', videoData, {
        // headers: {
        //     'Content-Type': 'multipart/form-data',
        // },
    });
    return response.data;
  } catch (error) {
    console.error("Error uploading video:", error);
    throw error;
  }
};

export const getVideoById = async (videoId) => {
    try {
        const response = await axiosInstance.get(`/videos/${videoId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching video with ID ${videoId}:`, error);
        throw error;
    }
};

export const updateVideo = async (videoId, videoData) => {
    try {
        const response = await axiosInstance.patch(`/videos/${videoId}`, videoData);
        return response.data;
    } catch (error) {
        console.error(`Error updating video with ID ${videoId}:`, error);
        throw error;
    }
}

export const deleteVideo = async (videoId) => {
    try {
        const response = await axiosInstance.delete(`/videos/${videoId}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting video with ID ${videoId}:`, error);
        throw error;
    }
}

export const ToggleVideoPublishStatus = async (videoId, isPublished) => {
    try {
        const response = await axiosInstance.patch(`/toggle/publish/${videoId}`, { isPublished });
        return response.data;
    } catch (error) {
        console.error(`Error toggling publish status for video with ID ${videoId}:`, error);
        throw error;
    }
}