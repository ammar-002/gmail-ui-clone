import React, { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { CiSearch } from "react-icons/ci";
import { FaRegQuestionCircle } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { CgMenuGridO } from "react-icons/cg";
import Avatar from "react-avatar";
import { useDispatch, useSelector } from "react-redux";
import { setSearchText, setUser } from "../../redux/appSlice";
import { motion } from "framer-motion";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
const Navbar = () => {
  const { User } = useSelector((store) => store.appSlice);
  const [toggle, settoggle] = useState(false);
  const [Input, setInput] = useState("");
  const dispatch = useDispatch();

  const LogoutHandle = () => {
    signOut(auth).then(() => {
      dispatch(setUser(null));
    }).catch((error) => {
      console.log(error);
    });
  }
  useEffect(() => {
    dispatch(setSearchText(Input));
  }, [Input]);
  return (
    <div className="mx-6 my-3 bg-[#F8FAFD]">
      <div className="navbar flex gap-10 items-center ">
        <div className="logo  flex items-center gap-3">
          <div className="menu text-2xl cursor-pointer">
            <GiHamburgerMenu />
          </div>
          <img
            src="https://img.icons8.com/color/512/gmail-new.png"
            alt=""
            className="w-10 cursor-pointer"
          />
          <h1 className="text-2xl text-gray-600">Gmail</h1>
        </div>
        <div className="search-bar flex relative items-center pl-[7vw]  ">
          <CiSearch className="absolute text-2xl  mx-2.5 md:block hidden " />
          <input
            value={Input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Search Gmail "
            className=" md:block hidden pl-10 bg-[#E9EEF6] rounded-3xl outline-none w-[60vw] h-[7vh]  text-lg    "
          />
        </div>
        <div className="icons text-2xl flex gap-6 pl-3 items-center ">
          <FaRegQuestionCircle className="md:block hidden cursor-pointer " />
          <IoSettingsOutline className="md:block hidden cursor-pointer" />
          <CgMenuGridO className="md:block hidden cursor-pointer" />
          <Avatar
            onClick={() => settoggle(!toggle)}
            src={`${User.photo}`}
            round={true}
            size="40"
            className="cursor-pointer"
          />
        </div>
      </div>
      {toggle && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={LogoutHandle}
          className="absolute right-7 p-2 bg-gray-100 text-red-500 font-semibold cursor-pointer   shadow-md"
        >
          <p> Logout</p>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
