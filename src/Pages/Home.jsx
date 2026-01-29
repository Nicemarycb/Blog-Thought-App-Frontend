import React, { useEffect, useState } from 'react'
import HomePost from '../Components/HomePost'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import axios from 'axios'
import { URL } from '../url'
import { useLocation } from 'react-router-dom'
import Loader from '../Components/Loder'
import { Link } from 'react-router-dom'
import { UserContext } from "../Context/UserContext"
import { useContext } from 'react'

function Home() {

  const {search}=useLocation()
  // console.log(search);
  const [posts, setPosts] = useState([])
  const [noResults,setNoResults]=useState(false)
  const [loader,setLoader]=useState(false)
  const {user}=useContext(UserContext)
 // console.log(user)


  const fetchPosts = async () => {
    setLoader(true)
    try {
      const res = await axios.get(URL + "/api/posts/"+search)
      //console.log(res.data)
      setPosts(res.data)
      if(res.data.length===0){
        setNoResults(true)
      }
      else{
        setNoResults(false)
      }
      setLoader(false)

    }
    catch (err) {
      console.log(err)
       setLoader(true)
    }
  }

  useEffect(() => {
    fetchPosts();

  }, [search])

  return (
    <>
      <Navbar />
      <div className='px-8 md:px-[200px] min-h-[80vh]'>
      {loader?<div className="h-[40vh] flex justify-center items-center"><Loader/></div>:!noResults?
        posts.map((post)=>(
          <>
          <Link to={user?`/posts/post/${post._id}`:"/login"}>
          <HomePost key={post._id} post={post}/>
          </Link>
          </>
     )):<h3 className="text-center font-bold mt-16">No posts available</h3>}

      </div>
      <Footer />



    </>

  )
}

export default Home
