import React from "react";
import { IoMdSquareOutline } from "react-icons/io";
import { CiStar } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSelectedEmail } from "./redux/appSlice";
import { motion } from "framer-motion";
const Message = ({ email }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const openMail = () => {
    navigate(`/mail/${email.id}`);
    dispatch(setSelectedEmail(email));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={openMail}
      className="border-b-1 border-gray-200 p-2  cursor-pointer hover:shadow-md "
    >
      <div className="flex items-center justify-between gap-2  ">
        <div className="icons flex gap-2 items-center">
          <div className="flex  items-center">
            <div className="p-2 cursor-pointer rounded-full hover:bg-gray-200">
              <IoMdSquareOutline />
            </div>
            <div className="p-2 cursor-pointer rounded-full hover:bg-gray-200 -ml-2 ">
              <CiStar />{" "}
            </div>
          </div>
          <p>
            <span className="font-bold">{email.recipient}</span>
            <span className="pl-5">
              {email.message.length > 40
                ? email.message.slice(0, 60) + "..."
                : email.message}
            </span>
          </p>
        </div>
        <div className="pr-3 ">
          <p>{new Date(email?.createdAt?.seconds * 1000).toUTCString()}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Message;
