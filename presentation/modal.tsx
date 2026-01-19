import { useSelector, useDispatch } from 'react-redux'
import { ModalProps, postType } from '@/types/types'
import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { Button } from 'primereact/button';
import { addPosts } from '@/redux/slices/postsSlice';

export default function Modal({isOpen, setIsOpen, postId} : ModalProps) {
  
    const dispatch = useDispatch();
    const posts = useSelector((state : {posts : postType[]}) => state.posts);

    return (
    <>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <DialogPanel className="max-w-lg space-y-4 border border-[#2D2D2D] bg-[#121212] p-12 text-[#F5F5F5]">
            <DialogTitle className="font-bold">Delete post</DialogTitle>
            <Description>This will permanently delete the post</Description>
            <p>Are you sure you want to delete it?</p>
            <div className="flex gap-4">
              <Button onClick={() => setIsOpen(false)} severity="info" label='Cancel'/>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}