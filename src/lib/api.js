import axios from "axios";

const API_BASE_URL = "https://shrimo.com/fake-api";

// API class that works with the real backend
class BlogApi {
  async getAllPosts() {
    try {
      const response = await axios.get(`${API_BASE_URL}/blog`);
      return response.data.blogs || [];
    } catch (error) {
      console.error("Error fetching posts:", error);
      throw new Error("Failed to fetch posts");
    }
  }

  async createPost(post) {
    try {
      const response = await axios.post(`${API_BASE_URL}/blog`, post);
      return response.data;
    } catch (error) {
      console.error("Error creating post:", error);
      throw new Error("Failed to create post");
    }
  }

  async deletePost(id) {
    try {
      await axios.delete(`${API_BASE_URL}/blog/${id}`);
    } catch (error) {
      console.error("Error deleting post:", error);
      throw new Error("Failed to delete post");
    }
  }

  async updatePost(id, post) {
    try {
      const response = await axios.put(`${API_BASE_URL}/blog/${id}`, post);
      return response.data;
    } catch (error) {
      console.error("Error updating post:", error);
      throw new Error("Failed to update post");
    }
  }
}

export const blogApi = new BlogApi();
