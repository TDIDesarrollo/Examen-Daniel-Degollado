import axios from "axios";
import { API_URL } from "@/lib/config";

export class PostRepository {
    async getPosts() {
        try {
            const resp = await axios.get(`${API_URL}/posts`);
            return resp.data;
        } catch (error: any) {
            console.error(error.message);
            return null;
        }
    }

    async searchPosts(query:string) {
        try {
            const resp = await axios.get(`${API_URL}/posts`);
            return resp.data;
        } catch (error: any) {
            console.error(error.message);
            return null;
        }
    }
}
