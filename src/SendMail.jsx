import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import { setOpen } from "./redux/appSlice";
import { db } from "./firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
const SendMail = () => {
  const open = useSelector((store) => store.appSlice.open);
  const dispatch = useDispatch();
  const [formData, setformData] = useState({
    recipient: "",
    subject: "",
    message: "",
  });
  const submitHandler = async (e) => {
    e.preventDefault();
    console.log(formData);
    await addDoc(collection(db, "emails"), {
      recipient: formData.recipient,
      subject: formData.subject,
      message: formData.message,
      createdAt: serverTimestamp(),
    });
    setformData({
      recipient: "",
      subject: "",
      message: "",
    });
  };
  const formHandler = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmitClick = (e) => {
    submitHandler(e); // important to prevent default
    dispatch(setOpen(false));
  };
  return (
    <div
      className={`${
        open ? "block" : "hidden"
      } w-[35vw] shadow-sm rounded-md h-[60vh] bg-white`}
    >
      <div className="users flex flex-col w-full  ">
        <div className="flex items-center justify-between pr-5 gap-2 bg-blue-50  rounded-t-md pt-2 pl-2 pb-2">
          <span>New Message</span>
          <div
            onClick={() => dispatch(setOpen(false))}
            className="cursor-pointer p-2 hover:bg-gray-200 rounded-full"
          >
            <RxCross2 />
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-2 pl-2">
          <input
            onChange={formHandler}
            name="recipient"
            value={formData.recipient}
            type="text"
            placeholder="Recipient"
            className="ouline-none focus:outline-none "
          />
          <hr className="text-gray-300" />
        </div>
        <div className="flex flex-col gap-2 pt-2 pl-2">
          <input
            onChange={formHandler}
            name="subject"
            value={formData.subject}
            type="text"
            placeholder="Subject"
            className="ouline-none focus:outline-none "
          />
          <hr className="text-gray-300" />
        </div>
        <div className="px-2 pt-2">
          <textarea
            name="message"
            value={formData.message}
            onChange={formHandler}
            placeholder="Message"
            className="w-full h-[150px] resize-none outline-none   border-transparent focus:border-transparent"
          ></textarea>
        </div>
        <div className="down-icons pt-15 px-5 ">
          <button
            onClick={handleSubmitClick}
            className="bg-[#0b57d0] text-white px-3 py-1 rounded-2xl"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default SendMail;
