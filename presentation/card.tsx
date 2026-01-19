import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useState, useRef } from "react";
import { useSelector, useDispatch } from 'react-redux'
import { useForm} from "react-hook-form"
import { Inputs, postType } from "@/types/types";
import { addPosts } from '@/redux/slices/postsSlice';

import { motion } from "motion/react"
import { AnimatePresence } from "motion/react"

import { GoAlertFill } from "react-icons/go";

import Modal from './modal';
        
export function Card({id, body, title} : postType){
    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm<Inputs>();

    const [editCard, setEditCard] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const toast = useRef<Toast>(null);

    const dispatch = useDispatch();
    const posts = useSelector((state : {posts : postType[]}) => state.posts);

    return(
        <div className="flex flex-col text-[#F8F8FF] p-2.5 w-full py-8 border-b-2 border-b-[#2D2D2D] bg-[#0D0D0D]">
             <Toast ref={toast}></Toast>
             <Modal isOpen={showModal} setIsOpen={setShowModal}  postId={id}/>
            <div className="flex justify-start">
                <div className=" text-[12px] font-bold">id: {id}</div>
            </div>
            <div className="text-[20px]">
                {editCard ? <input className="w-full h-12 focus:outline-none" type="text" placeholder="Title" defaultValue={title} {...register("title", { required: true })} /> : <div>{title}</div>}
            </div>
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
            <div className="text-gray-500 text-[15px]">
                {editCard ? <textarea className="w-full h-12 focus:outline-none" placeholder="What's on your mind right now?" defaultValue={body} {...register("body", { required: true })} /> : 
                <div>
                    {body.slice(0, 250)}
                    {body.length > 250 ? "..." : null}
                </div>}
            </div>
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
        </div>
    )
}