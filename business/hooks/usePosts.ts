import { useEffect, useState } from "react";
import { PostService } from "../services/PostService";
import { PostRepository } from "@/data/PostRepository";
import { Post } from "../models/Post";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const service = new PostService();

  useEffect(() => {
    async function getData(){
        const data = await service.getPosts();
        setPosts(data);
    }

    getData();
  }, []);

  return posts;
}