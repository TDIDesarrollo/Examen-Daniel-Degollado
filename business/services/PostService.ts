import { PostRepository } from "@/data/PostRepository";
import { Post } from "../models/Post";

export class PostService {
    repo = new PostRepository();

    async getPosts(){
        const posts = await this.repo.getPosts();
        return posts;  
    }

    async searchPosts(query:string){
        const posts = await this.repo.searchPosts(query);
        return posts.filter((p: Post) => p.title.includes(query));
    }
}