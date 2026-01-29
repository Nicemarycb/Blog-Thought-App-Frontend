import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Comments from '../Components/Comments'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { URL, IF } from '../url'
import { UserContext } from '../Context/UserContext'
import Loder from '../Components/Loder'

function PostDetails() {

    const postId = useParams().id
    const [post, setPost] = useState({})
    const { user } = useContext(UserContext)
    const [comments, setComments] = useState([])
    const [comment,setComment]=useState("")
    const [loader, setLoader] = useState(false)
    const navigate = useNavigate()



    ///fetch post portion
    const fetchPost = async () => {
        setLoader(true)
        try {
            const res = await axios.get(URL + "/api/posts/" + postId)
            //  console.log(res.data)
            setPost(res.data)
            setLoader(false)
        }
        catch (err) {
            console.log(err)
            setLoader(true)
        }
    }

    //delete post portion

    const handleDeletePost = async () => {

        try {
            const res = await axios.delete(URL + "/api/posts/" + postId, { withCredentials: true })
            console.log(res.data)
            navigate("/")

        }
        catch (err) {
            console.log(err)
        }

    }

    useEffect(() => {
        fetchPost();

    }, [postId])

    //comment section begins

    //fectch comment section

    const fetchPostComments = async () => {
        //setLoader(true)
        try {
            const res = await axios.get(URL + "/api/comments/post/" + postId)
            setComments(res.data)
            //setLoader(false)

        }
        catch (err) {
            // setLoader(true)
            console.log(err)
        }
    }

    useEffect(() => {
        fetchPostComments()

    }, [postId])

    //post comment section
    
    const postComment=async(e)=>{
        e.preventDefault()
        try{
          const res=await axios.post(URL+"/api/comments/create",
          {comment:comment,author:user.username,postId:postId,userId:user._id},
          {withCredentials:true})
          
          fetchPostComments()
           setComment("")
          window.location.reload(true)
    
        }
        catch(err){
             console.log(err)
        }
    
      }



    return (
        <div>
            <Navbar />
            {loader ? <div className="h-[80vh] flex justify-center items-center w-full"><Loder /></div> : <div className="px-8 md:px-[200px] mt-8">
                <div className='flex-justify-between items-center'>
                    <h1 className='text-2xl font-bold text-black md:text-3xl'>{post.title} </h1>
                    {user?._id === post?.userId &&
                        <div className='flex items-center justify-center space-x-2'>
                            <p className="cursor-pointer" onClick={() => navigate("/edit/" + postId)}><i class="fa-solid fa-pen-to-square"></i></p>
                            <p className="cursor-pointer" onClick={handleDeletePost}><i class="fa-solid fa-trash"></i></p>
                        </div>}

                </div>
                <div className='flex items-center justify-between mt-2 md:mt-4'>
                    <p>@{post.username}</p>
                    <div className='flex space-x-2'>
                        <p>{new Date(post.updatedAt).toString().slice(0, 15)}</p>
                        <p>{new Date(post.updatedAt).toString().slice(16, 24)}</p>
                    </div>

                </div>
                <img src={IF + post.photo} className='w-full mx-auto mt-8' alt="" />
                <p className='mx-auto mt-8'>{post.desc}</p>
                <div className='flex items-center mt-8 space-x-4 font-semibold'>
                    <p>Category</p>
                    <div className='flex  justify-center items-center space-x-2 '>
                        {post.categories?.map((c, i) => (
                            <div key={i} className='bg-gray-300 rounded-lg px-3 py-1'>{c}</div>
                        ))}


                    </div>
                </div>
                <div className='flex flex-col mt-4'>
                    <h3 className='mt-6 mb-4 font-semibold'>Comments</h3>

                    {/* comments */}
                    {comments?.map((c) => (
                        <Comments key={c._id} c={c} post={post}/>
                    ))}


                </div>

                {/* write comments */}
                <div className=' w-fullflex flex-col mt-4 md:flex-row'>
                    <input  onChange={(e)=>setComment(e.target.value)} type="text" placeholder='write a Comment' className='md:w-[80%] outline-none py-2 px-4 mt-4 md:mt-0' />
                    <button onClick={postComment}className='bg-black  text-sm text-white px-4 py-2 md:w-[20%] mt-4 md:mt-0'>Add comment</button>
                </div>
            </div>}
            <Footer />
        </div>
    )
}

export default PostDetails
