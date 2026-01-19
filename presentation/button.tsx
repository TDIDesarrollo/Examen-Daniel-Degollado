import { ButtonProps } from "@/types/types"

export default function Button({children, variant} : ButtonProps){
    const base = "flex justify-center items-center h-10 px-4 py-2 inline-flex rounded-2xl cursor-pointer";
    const styles = {
        primary: `${base} bg-indigo-700 text-white hover:bg-indigo-800`,
        white: `${base} bg-white text-black border-2 border-gray-200 hover:bg-gray-200`,
    };


    return(
        <div className={`self-start ${styles[variant]}`}>
            {children}
        </div>
    )
}