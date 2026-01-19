'use client';

import { Card } from "@/presentation/card";
import { useEffect, useState } from "react";
import SearchFilter from "@/presentation/searchFilter";
import { PostService } from "@/business/services/PostService";
import { Post } from "@/business/models/Post";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  const service = new PostService();
  
  const [query, setQuery] = useState("");
  
  useEffect(() => {
    async function getData(){
        const data = await service.getPosts();
        setPosts(data);
    }

    getData();
  }, []);

  async function handleSearch() {
    const data = await service.searchPosts(query);
    if(data.length == 0){

    }
    setPosts(data);
  }


  return (
    <div className="flex flex-col min-h-screen justify-center w-full md:w-full py-4 ml-[0%] bg-[#0D0D0D] px-5 md:mt-[0%]">
      <SearchFilter query={query} setQuery={setQuery} handleSearch={handleSearch}></SearchFilter>
      {posts.map(post => {
        return(
          <Card key={post.id} id = {post.id} body = {post.body} title = {post.title}/>
        )})}
    </div>
  );
}
