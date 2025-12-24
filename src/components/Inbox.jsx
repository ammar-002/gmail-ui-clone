import React, { useState } from "react";
import { FaRegSquare } from "react-icons/fa";
import {
  MdInbox,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdOutlineKeyboardArrowDown,
} from "react-icons/md";
import { IoReloadOutline } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";
import { GoTag } from "react-icons/go";
import { MdOutlinePeople } from "react-icons/md";
import { IoMdInformationCircleOutline } from "react-icons/io";
import Messages from "../Messages";

const Inbox = () => {
  const [MailTypeSelected, setMailTypeSelected] = useState(0);
  const mailTypes = [
    {
      icon: <MdInbox />,
      title: "Primary",
    },
    {
      icon: <GoTag />,
      title: "Promotion",
    },
    {
      icon: <MdOutlinePeople />,
      title: "Social",
    },
    {
      icon: <IoMdInformationCircleOutline />,
      title: "Updates",
    },
  ];

  return (
    <div className=" bg-white pl-5 pt-5 w-[75%]  rounded-t-xl">
      <div className="icons flex justify-between pr-8 pb-6   ">
        <div className="flex gap-5 pl-2 items-center">
          <div className=" flex  ">
            <div className="p-1 hover:bg-gray-200 rounded-sm cursor-pointer ">
              <FaRegSquare  />
            </div>
            <div className="p-1 hover:bg-gray-200 rounded-sm cursor-pointer ">
              <MdOutlineKeyboardArrowDown />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="cursor-pointer rounded-full p-2 hover:bg-gray-200 ">
              <IoReloadOutline />
            </div>
            <div className="cursor-pointer rounded-full p-2 hover:bg-gray-200 ">
              <CiMenuKebab />
            </div>
          </div>
        </div>
        <div className="flex gap-4   ">
          <p>1-50 of 1000 </p>
          <button className="cursor-pointer rounded-full p-2 hover:bg-gray-200 ">
            <MdKeyboardArrowLeft />
          </button>
          <button className="cursor-pointer rounded-full p-2 hover:bg-gray-200 ">
            <MdKeyboardArrowRight />
          </button>
        </div>
      </div>
      <div className="scrollable overflow-y-auto h-[78vh] ">
        <div className="flex mt-5 ">
        {mailTypes.map((item, index) => (
          <button
            key={index}
            className={` ${
              MailTypeSelected === index
                ? "border-b-4 border-blue-600"
                : "border-b-4 border-transparent"
            } flex items-center gap-2 w-[18vw]   hover:bg-gray-100 p-3 cursor-pointer `}
            onClick={() => setMailTypeSelected(index)}
          >
            {item.icon}
            <span>{item.title}</span>
          </button>
        ))}
      </div>
      <Messages />
      </div>
    </div>
  );
};

export default Inbox;
