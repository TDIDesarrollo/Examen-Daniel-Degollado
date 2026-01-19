import { ReactNode } from "react";
import { Toast } from "primereact/toast";
import { Post } from "@/business/models/Post";

export type postType = {
    id:number,
    title:string,
    body:string
}

export type ButtonProps = {
  children: ReactNode;
  variant: "primary" | "white";
};

export type CreatePostProps = {
    setCreatePost:React.Dispatch<React.SetStateAction<boolean>>,
}

export type Inputs = {
  title: string
  body: string
} 

export type ModalProps = {
  isOpen: boolean,
  setIsOpen:any,
  postId:number
}

export type SearchFilterProps = {
  query:string,
  setQuery:any,
  handleSearch:any
};
