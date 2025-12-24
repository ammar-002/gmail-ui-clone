import React, { useState } from "react";
import { LuPencil } from "react-icons/lu";
import { MdInbox } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";
import { TfiTimer } from "react-icons/tfi";
import { IoMdSend } from "react-icons/io";
import { GrDocument } from "react-icons/gr";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useDispatch } from "react-redux";
import { setOpen } from "../redux/appSlice";
const Sidebar = () => {
  const dispatch = useDispatch()
  const menuItems = [
    {
      title: "Inbox",
      icon: <MdInbox />,
    },
    {
      title: "Starred",
      icon: <FaRegStar />,
    },
    {
      title: "Snoozed",
      icon: <TfiTimer />,
    },
    {
      title: "Sent",
      icon: <IoMdSend />,
    },
    {
      title: "Draft",
      icon: <GrDocument />,
    },
    {
      title: "More",
      icon: <MdOutlineKeyboardArrowDown />,
    },
  ];
  return (
    <div className="w-[20%] my-5  ">
      <div className="compose font-semibold relative flex items-center pl-5 ">
        <LuPencil className="absolute mx-3 text-xl" />
        <button onClick={()=>dispatch(setOpen(true))} className="bg-[#C2E7FF] px-6 py-4 rounded-xl  pl-10 cursor-pointer hover:shadow-md ">
          Compose
        </button>
      </div>
      <div className="menu-items flex flex-col mt-5 text-md ">
        {menuItems.map((menuItem, index) => (
          <div
            key={index}
            className="flex items-center hover:bg-[#EBEDF0] gap-5 pl-10   pt-1 pb-1 rounded-tr-xl rounded-br-xl cursor-pointer "
          >
            <div>{menuItem.icon}</div>
            <div>{menuItem.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
