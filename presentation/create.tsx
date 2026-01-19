import { AiOutlineSend, AiOutlineUpload } from "react-icons/ai";
import { CreatePostProps, postType } from "@/types/types";
import { Toast } from 'primereact/toast';
import { FileUpload } from 'primereact/fileupload';

import { useState, useRef } from "react";
import Image from "next/image";
import { useSelector, useDispatch } from 'react-redux'
import { addPosts } from "@/redux/slices/postsSlice";
import { useForm} from "react-hook-form"
import { Inputs } from "@/types/types";
import { motion } from "motion/react"
import { AnimatePresence } from "motion/react"

import { GoAlertFill } from "react-icons/go";

import { createPost } from "@/data/PostRepository";

import Button from "./button"

export default function CreatePost({setCreatePost} : CreatePostProps){
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();
    const toast = useRef<Toast>(null);
    const dispatch = useDispatch()
    const posts = useSelector((state : {posts : postType[]}) => state.posts)

    const [preview, setPreview] = useState<string>("");

    function onSelect(e:any){
        toast.current?.show({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life:3000 });
        const file = e.files[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setPreview(objectUrl);
        }
    }

    async function onSubmit(data:Inputs){
         let newId = 0;
        
        if (posts.length > 0) {
            newId = posts.at(posts.length - 1)!.id + 1; 
        } else {
            newId = 1;
        }
        let newPost = {id:newId, title:data.title, body: data.body};
        let newPostList = [...posts, newPost]
        if(await createPost(newPost)){
            dispatch(addPosts(newPostList));
            toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Post created', life:3000 });
        }
    }

    return(
        <div className="flex flex-col p-2.5 border-b-2 border-b-[#2D2D2D] bg-[#0D0D0D]">
            <Toast ref={toast} />

            <form className="flex flex-col gap-1.5">
                <input className="text-[#F8F8FF] text-[20px] w-full h-12 focus:outline-none" type="text" placeholder="Title" {...register("title", { required: true })} />
                {errors.title && <AnimatePresence>
                    <motion.div
                        key={"box"}
                        initial={{ height:0, opacity: 0 }}
                        animate={{ height:40, opacity: 1 }}
                        exit={{ height:0, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-1.5 w-full h-8 bg-red-100 p-2 overflow-hidden text-red-400"

                    >
                        <GoAlertFill/>
                        <p>This field is required</p>
                    </motion.div>
                </AnimatePresence>}
                <input className="text-gray-500 text-[15px] w-full h-12 focus:outline-none" type="text" placeholder="What's on your mind right now?" {...register("body", { required: true })} />
                {errors.body && <AnimatePresence>
                    <motion.div
                        key={"box"}
                        initial={{ height:0, opacity: 0 }}
                        animate={{ height:40, opacity: 1 }}
                        exit={{ height:0, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-1.5 w-full h-8 bg-red-100 p-2 overflow-hidden text-red-400"

                    >
                        <GoAlertFill/>
                        <p>This field is required</p>
                    </motion.div>
                </AnimatePresence>}
                {preview != "" ? <Image src={preview} alt={preview} width={300} height={300}></Image> : null}
            </form>
            <div className="flex gap-2.5 self-end items-center">
                <div onClick={_ => setCreatePost(prev => !prev)}><Button variant="white">Cancel</Button></div>
                <FileUpload  mode="basic" name="demo[]" url="/api/upload" accept="image/*, application/pdf" chooseLabel="Upload" maxFileSize={1000000} onSelect={onSelect}
                    chooseOptions={{
                        icon: 'pi pi-upload',
                        className: 'p-button-rounded p-button-outlined px-4 py-2 h-10',
                    }}
                />
                <Button variant="primary">
                    <div onClick={handleSubmit(onSubmit)} className="flex justify-between items-center gap-2.5">
                        <div>Post</div>
                        <AiOutlineSend />
                    </div>
                </Button>
            </div>
        </div>
    )
}