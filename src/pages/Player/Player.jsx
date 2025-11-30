import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
 
const Player = () =>{

  const {id}= useParams();
  const navigate = useNavigate();

  const[apiData, setApiData]=useState({
    name:"",
    key:"",
    published_at: "",
    typeof:""
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNDVhZjM4YzVjNDNjMjg5YTM3OGNmZjM3OGExN2VmYyIsIm5iZiI6MTc2MjkzMDM5OC4xNSwic3ViIjoiNjkxNDJlZGU0MzllYzQ2ZDcxOWFjZjdiIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.S9Iwrg0tXRxXN_gFqo2bzp6LACG0gH7t5fm33KOyUwA'
  }
};

useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(response => response.json())
  .then(response => setApiData(response.results[0]))
  .catch(err => console.error(err));
},[])



  return(
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className='player-info'>
        <p>{apiData.published_at}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}
export default Player