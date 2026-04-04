
import React, { useState } from "react";
import { useEffect,useRef } from "react";
import { useContext } from "react";
import { AuthContext } from "../../auth/authProvider";
import api from "../../auth/axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rag_logo from "../../assets/logo.png"
import { useNavigate } from "react-router-dom";



import {
  Menu,
  MessageSquare,
  Plus,
  Send,
  MoreVertical,
  Link,
  Upload,
  LogOut,
  X,
  Rss,
  ConeIcon,
  Copy,
} from "lucide-react";

export default function ChatDashboard() {
  const bottomRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const {logout,user}=useContext(AuthContext)
   const [files, setFiles] = useState([]);
   const [uploading,setUploading]=useState(false)
   const [status, setStatus] = useState("");
   const [chatroom,setChartroom]=useState(null)

   const navigate = useNavigate()

  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [searching,setSearching]=useState(false)
  const [sessionForm,setSessionForm]=useState(false)
  const [title,setTitle]=useState('')
  const [copyLink,setCopyLink]=useState(false)
  const [inviteToken,setInviteToken]=useState('')

   const handleLogout=()=>{
   logout();
   
  }

  const formatText = (text) => {
  if (!text) return "";

  return (
    text
      // Add spacing before numbered lists
      .replace(/(\d+\.)/g, "\n$1")

      // Add spacing before bullet points
      .replace(/-\s\*\*/g, "\n- **")

      // Fix line breaks
      .replace(/\n{2,}/g, "\n\n")

      // Ensure proper spacing after colons
      .replace(/:\s\*\*/g, ":\n**")
  );
};

  useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);

  useEffect(()=>{

       const FetchQuerLogs=async()=>{
          try{
                const res= await api.get("ai/get/chatroom/history/",{params:{chat_room_id:chatroom}})
                // console.log(res.data)
                setMessages(res.data.messages)
          }catch(error){
                console.log("Error at fetching chatroom history")
          }
       }  

       FetchQuerLogs()

  },[chatroom])



  useEffect(()=>{
      const fetchSessions=async()=>{
           const res = await api.get("/ai/chatroom/create/fetch/")
           setSessions(res.data.chat_rooms)
      }

      fetchSessions()
  },[])


  const handleSend = async() => {
    if (!input.trim()) return;

    const UserMsg = { text: input, sender: "question" };
     setMessages((prev) => ([
      ...prev,UserMsg
    ]));
    setSearching(true)


    const res = await api.post("/ai/search/query/",{query:input,"chat_room_id":chatroom})
    // console.log(res.data)
    const formattedText = formatText(res.data.response);

    setSearching(false)

    const AiMsg = { text: formattedText, sender: "response" };
    setMessages((prev) => ([
      ...prev,AiMsg
    ]));
  

   
    setInput("");
  };

  const createNewSession = () => {
        setSessionForm(true)
        
  };

  const handleChatRoom=async()=>{
      setSessionForm(false)
      const res = await api.post("/ai/chatroom/create/fetch/",{title:title})
      // console.log(res.data)
      const data = res.data
      setSessions((prev)=>([...prev,data]))
      setTitle('')
      
  }

  const handleGenerateLink = async() => {
        try{
            const res = await api.get("/invitations/generate/invite/")
            // console.log(res.data)
            setInviteToken(res.data.invite_link)
            setCopyLink(true)
            
        }catch(error){
            console.log("error at generating invite link:",error)
        }
  };

  const handleLinkCopy=async()=>{
      try{
         await navigator.clipboard.writeText(inviteToken)
         console.log("successfully copied the token")
         alert("successfully copied the token")
         

      }catch(error){
        console.log("error at copying invite link!",error)
         alert("failed to copied the token")
      }finally{
        setCopyLink(false)
      }
  }

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleUpload = async (e) => {
    setUploading(true)
      const formdata = new FormData();

      files.forEach((file)=>{
        formdata.append("files",file)

      })

      {user?.id && formdata.append("user_id",user.id)}
       {user?.company && formdata.append("company_id",user.company.id)}

      // console.log(formdata)

      setStatus("📄 Uploading documents...");
    await delay(1500);

    setStatus("✂️ Splitting documents...");
    await delay(1500);

    setStatus("🧠 Creating embeddings...");
    await delay(2000);

    setStatus("☁️ Storing in database...");
    await delay(1500);

    

      try{
           const res = await api.post("/documents/upload/document/",formdata)
          //  console.log(res.data)
           console.log("successfully uploaded docs")
           setStatus("🟢 Completed!");
           await delay(1000);
      }catch(error) {
          console.log("error",error)
          console.log("error at uploading docs !")
          setStatus("failed!, try again?")
          await delay(1000);
      }finally{
          setTimeout(() => {
             setUploading(false);
             setStatus("");
         }, 1500);
      }




  };

  const handleFileChange = (e)=>{
    setFiles(Array.from(e.target.files));
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      
      {/* Sidebar */}
      <div
        className={`bg-slate-900 fixed inset-y-0 left-0 z-50 p-4 w-64 flex flex-col transition-transform duration-300
       ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
         md:translate-x-0 md:static`}
      >
         <div className="flex justify-start gap-3 items-end mb-4">
            <img className="w-15 rounded-full" src={rag_logo}></img>
          <h1 className="text-xl font-bold text-center mb-4 text-green-400">RAG AI</h1>
             <button className="ml-3" onClick={() => setSidebarOpen(false)}>
              <X />
            </button>
         </div>
        <button
          onClick={createNewSession}
          className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg mb-4"
        >
          <Plus size={16} /> New Chat
        </button>

        {sessionForm && (
          <form onSubmit={handleChatRoom} className="flex flex-col gap-2 justify-between items-center">
             <label className="text-slate-400 ">Title: <input value={title} onChange={(e)=>{setTitle(e.target.value)}} type="text" required className="bg-slate-600 rounded text-white p-1" /></label>
              <div className="flex justify-between items-center">  
                <button  onClick={()=>{setSessionForm(false)}} className="bg-red-700 rounded p-1"><X/></button>
                  <button type="submit" className="bg-green-700 rounded p-1 ml-3"><Send/></button>
                 

              </div>
          </form>
        )}

        <div className="flex-1 overflow-y-auto space-y-2">
          {sessions.map((s) => (
            <div
              key={s.id}
              onClick={() => setChartroom(s.id)}
              className={`p-2 rounded-lg cursor-pointer ${
                chatroom === s.id
                  ? "bg-slate-950"
                  : "hover:bg-gray-950"
              }`}
            >
              <MessageSquare size={14} className="inline mr-2" />
              {s.title}
            </div>
          ))}
        </div>

        <button className="flex transition duration-300 transform hover:-translate-y-2  rounded justify-start w-full items-center bg-slate-800" onClick={()=>{navigate('/profile')}}>
           <div className="flex flex-col gap-2 p-2">
              <div className="flex gap-1 justify-center items-center">
                 <img className="w-15 rounded-full" src={rag_logo}></img>
                  <div>
                    {user?.role && <h1 className="text-2xl text-green-600 capitalize font-semibold">{user.role}</h1>}
                    <h2 className=" text-slate-400 text-center">Building ....</h2>
                  </div>
              </div>
              
           </div>
        </button>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col relative">

        {/* Top Bar */}
        <div className="flex items-center justify-between p-3 border-b border-gray-700">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden"
          >
            <Menu />
          </button>

          <h1 className="text-lg font-semibold">Chat</h1>

          {user?.company && <h1 className="text-lg capitalize font-semibold">{user.company.name}</h1>}

          <button onClick={() => setMenuOpen(true)}>
            <MoreVertical />
          </button>
        </div>

        {uploading && (
         <div className="fixed inset-0 z-100 flex items-center justify-center">

           {/*  Blur background */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

          {/*  Loader card */}
          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 
                    rounded-2xl shadow-2xl px-8 py-6 flex flex-col items-center gap-4 
                    w-[90%] max-w-md text-center">

           {/* Spinner */}
           <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>

           {/* Big status text */}
           <h2 className="text-white text-lg sm:text-xl font-semibold">
             {status}
             </h2>

           {/* Subtext */}
          <p className="text-gray-300 text-sm">
            Please wait while we process your documents...
           </p>

            </div>
        </div>
)}

        {copyLink && (
         <div className="fixed inset-0 z-100 flex items-center justify-center">

           {/*  Blur background */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

          {/*  Loader card */}
          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 
                    rounded-2xl shadow-2xl px-8 py-6 flex flex-col items-center gap-4 
                    w-[90%] max-w-md text-center">
          <h1 className="text-center text-green-600 font-bold text-3xl">Invite Link</h1>

         <span className="flex justify-center items-center gap-2">

               <input disabled className="bg-slate-700 rounded text-white p-1 border border-slate-950"   type="password" placeholder="*****  *****  *****" />
           {/* Big status text */}
           <button onClick={handleLinkCopy} className="text-white hover:bg-slate-900 p-2 rounded text-lg sm:text-xl font-semibold">
             <Copy/> 
             </button>
         </span>

         <span className="text-start bg-slate-900 p-4 rounded-2xl">Share this link with your Employee! & Let your employees get into your company AI WorkSpace</span>


           {/* Subtext */}
          <p className="text-gray-300 text-sm">
            Please copy and save it securely ! , <span className="text-red-700">It will not be avialiable again!</span>
           </p>
            <h1 className="text-center text-xl text-green-500">GuideLines</h1>
           <span className="flex flex-col gap-1 justify-center items-start ">
               <p>Make sure the link works only ONCE </p>
               <p>Do NOT share this to other than your employees!</p>
           </span>

            </div>
        </div>
)}

       {chatroom ? (
        
        <div className="flex-1 overflow-y-auto flex justify-center px-2">
          <div className="w-full max-w-5xl space-y-4 py-6">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg max-w-lg mb-2 text-slate-950 ${
                  msg.sender === "question"
                    ? "bg-slate-800  ml-auto"
                    : " bg-slate-900 text-white"
                }`}
              >
                  <div className="prose prose-invert prose-sm max-w-none leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-xl font-bold text-green-400 mb-3">
              🚀 {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-lg font-semibold text-blue-400 mt-4 mb-2">
              {children}
            </h2>
          ),
          p: ({ children }) => (
            <p className="text-gray-300 mb-2">{children}</p>
          ),
          li: ({ children }) => (
            <li className="mb-1 text-gray-200">{children}</li>
          ),
          strong: ({ children }) => (
            <strong className="text-green-400 font-semibold">
              {children}
            </strong>
          ),
        }}
      >
        {msg.text}
      </ReactMarkdown>
    </div>
              </div>

              

            ))}
            <div ref={bottomRef}></div>

             {searching && (
            
            <div className="bg-slate-800 rounded max-w-lg p-3 space-y-2 mb-10 animate-pulse">
                <div className="h-3 bg-slate-700 rounded w-3/4"></div>
                <div className="h-3 bg-slate-700 rounded w-1/2"></div>
          </div>
          )}
          </div>
         
        </div>
       ):(<>
            <div className="flex flex-col flex-1 justify-center items-center mx-auto"> 
                   <span className="text-3xl text-white text-center">What's on your mind Today ?</span> 
                   <span className="text-gray-600 text-xl"> Please select chatRoom....</span>
            </div>
            </>
       )} 

        {/* Input */}
        <div className="border-t border-gray-700 p-3 flex justify-center">
          <div className="w-full max-w-3xl flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message..."
              className="flex-1 p-3 rounded-lg bg-[#020617] border border-gray-600"
            />
            <button
              onClick={handleSend}
              className="bg-green-500 text-slate-950 p-3 rounded-lg"
            >
              <Send />
            </button>
          </div>
        </div>
      </div>

   

      {/* RIGHT OVERLAY MENU */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
          <div className="w-72 bg-[#020617] p-4 flex flex-col gap-4">
            
            {/* Close */}
            <button onClick={() => setMenuOpen(false)}>
              <X />
            </button>

            {/* Generate Link */}
           {user?.role=='admin' &&  <button
              onClick={handleGenerateLink}
              className="flex items-center gap-2 bg-slate-950 hover:bg-slate-900 p-3 rounded-lg"
            >
              <Link /> Generate Invite Link
            </button>}

            {/* Upload */}
          {user?.role=='admin' &&   <label className="flex items-center gap-2 bg-slate-950 hover:bg-slate-900 p-3 rounded-lg cursor-pointer">
              <Upload /> Upload Documents
              <input type="file" multiple className="hidden" onChange={handleFileChange} />
              <button  className="bg-slate-700 hover:text-slate-950  text-white hover:bg-green-600 p-2  rounded" onClick={handleUpload}>Upload</button>
            </label>}

            {/* Logout */}
             <button onClick={handleLogout} className="flex items-center gap-2 hover:bg-red-600 bg-slate-900 p-3 rounded-lg">
              <LogOut /> Logout
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
}