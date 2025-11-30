// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKhwnOwNAtW9v4GbPyGVyChAnwrl9331U",
  authDomain: "netstar-29ecc.firebaseapp.com",
  projectId: "netstar-29ecc",
  storageBucket: "netstar-29ecc.firebasestorage.app",
  messagingSenderId: "760362151278",
  appId: "1:760362151278:web:4c910c83fbebdef46f657f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app);
const db= getFirestore(app);

const signup = async (name,email,password)=>{
    try{
       const res= await createUserWithEmailAndPassword(auth,email,password);
       const user=res.user;
       await addDoc(collection(db, "user"),{
        uid:user.uid,
        name,
        authProvider:"local",
        email
       })
    }
    catch(error){
        console.log(error);
        toast.error(error.code);
    }
}

const login = async(email,password)=> {
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }
    catch(error){
        console.log(error);
        toast.error(error.code);
    }
}

const logout=async()=>{
    signOut(auth);
}

export{auth,db,login,signup,logout};