import React,{ useEffect, useState } from "react";
import axios from "axios";


const ImageSearch = ({setShowimg}) => {

    const [search, setSearch] = useState("");

    useEffect(()=>{
        handleS();
    },[])

    function handleS(e){
        e && e.preventDefault();
        // console.log(process.env.REACT_APP_UNSPLASH_KEY);
        

        axios.get("https://api.unsplash.com/search/photos",
            //api body
            {
            //api header
            headers :{
                "Accept-Version" : "v1",
                Authorization : `Client-ID ${process.env.REACT_APP_UNSPLASH_KEY}`  

            },
            params:{
                query : search || "random"
            }
        })
        .then((response)=> {console.log(response.data)
            setShowimg(response.data.results)
        }
        )
        .catch((err)=> {console.log(err)}
        )
    }


    return(
        <div>
            <form onSubmit={handleS}>
                <input onChange={(e)=>setSearch(e.target.value)} type="text" placeholder="Search Images"></input>
                <button type="submit">Search</button>
            </form>
        </div>
    )
}

export default ImageSearch;