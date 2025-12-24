import React, { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "./firebase";
import { useDispatch, useSelector } from "react-redux";
import { setEmails } from "./redux/appSlice";
import Message from "./Message"
const Messages = () => {
    const {  emails,SearchText } = useSelector(store => store.appSlice);
    const [tempMails, settempMails] = useState(emails)
  const dispatch = useDispatch();
   useEffect(() => {
    const q = query(collection(db, "emails"), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allEmails = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      dispatch(setEmails(allEmails));
    });
    return () => unsubscribe(); // Cleanup function to unsubscribe when component unmounts
  }, []);
  useEffect(() => {
       const filteredEmail = emails?.filter((email) => {
      return email.subject.toLowerCase().includes(SearchText.toLowerCase()) || email.recipient.toLowerCase().includes(SearchText.toLowerCase()) || email.message.toLowerCase().includes(SearchText.toLowerCase())
    });
    settempMails(filteredEmail)
  }, [SearchText,emails])
  

  return <div>
    {
      tempMails && tempMails?.map((email)=> <Message email={email}/> )
    }
  </div>;
};

export default Messages;
