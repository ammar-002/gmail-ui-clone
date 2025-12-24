import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdMore, IoMdArrowBack } from "react-icons/io";
import {
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdDeleteOutline,
  MdOutlineReport,
  MdOutlineMarkEmailUnread,
  MdOutlineWatchLater,
  MdOutlineAddTask,
  MdOutlineDriveFileMove,
  MdKeyboardArrowDown,
} from "react-icons/md";

import { CiStar } from "react-icons/ci";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { GoReply } from "react-icons/go";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { BiArchiveIn } from "react-icons/bi";
import { useSelector } from "react-redux";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import {motion} from 'framer-motion'

const Mail = () => {
  const params = useParams()
  const id  = params.id
  const deleteMail = async ()=>{
    await deleteDoc(doc(db, "emails", id));
    navigate("/")
  }
  const {selectedEmail} = useSelector(store=>store.appSlice)
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.3, ease: "easeOut" }} className="mail bg-white pl-5 pt-2 w-[75%] overflow-y-auto h-[85vh] rounded-t-xl  ">
      <div className="all-icons flex items-center justify-between pr-8">
        <div className="icons flex gap-5 text-lg">
          <div
            onClick={() => navigate("/")}
            className="cursor-pointer p-2 hover:bg-gray-200 rounded-full"
          >
            <IoMdArrowBack />
          </div>
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <BiArchiveIn />
          </div>
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <MdOutlineReport />
          </div>
          <div onClick={()=>deleteMail(id)} className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <MdDeleteOutline />
          </div>  
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <MdOutlineMarkEmailUnread />
          </div>
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <MdOutlineWatchLater />
          </div>
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <MdOutlineAddTask />
          </div>
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <MdOutlineDriveFileMove />
          </div>
          <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
            <IoMdMore />{" "}
          </div>
        </div>
        <div className="flex gap-4   ">
          <p>1 of 1000 </p>
          <button className="cursor-pointer rounded-full p-2 hover:bg-gray-200 ">
            <MdKeyboardArrowLeft />
          </button>
          <button className="cursor-pointer rounded-full p-2 hover:bg-gray-200 ">
            <MdKeyboardArrowRight />
          </button>
        </div>
      </div>
      <div className="mail-headers  w-[100%]">
        <div className="subject pl-15 pt-7 flex items-center gap-3  ">
          <div className="text-xl ">{selectedEmail?.subject }</div>
          <div className="rounded-sm  px-2 bg-gray-200">Inbox</div>
        </div>
        <div className="users pl-15 pt-5">
          <div className=" flex justify-between pr-5 items-center">
            <div className="font-bold">{selectedEmail?.recipient}</div>
            <div className="mail-body-options flex gap-2 items-center">
              <div className="">{new Date(selectedEmail?.createdAt?.seconds*1000).toUTCString()}</div>
              <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
                <CiStar />
              </div>
              <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
                <MdOutlineEmojiEmotions />
              </div>
              <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
                <GoReply />
              </div>
              <div className="cursor-pointer p-2 hover:bg-gray-200 rounded-full">
                <HiOutlineDotsVertical />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 ">
            <span>to me</span>
            <div className="p-1 cursor-pointer hover:bg-gray-200 ">
              <MdKeyboardArrowDown className="pt-1 text-xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="mail-body pl-15 pt-2  ">
        <p>
          {selectedEmail?.message}
        </p>
      </div>
    </motion.div>
  );
};

export default Mail;
