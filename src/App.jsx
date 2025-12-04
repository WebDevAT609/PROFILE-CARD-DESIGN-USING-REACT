import React from 'react'
import Card from './components/Card'

function App() {
  const profiles = [
  {
    id: 1,
    name: "Atish Tigga",
    nickname: "@Atish_Tigga",
    gmail: "atishtigga@gmail.com",
    profileImage: "https://images.unsplash.com/photo-1728577740843-5f29c7586afe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY3fHx8ZW58MHx8fHx8",
    backgroundImage: "https://images.unsplash.com/photo-1764336312138-14a5368a6cd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDl8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D",
    posts: 600,
    following: 100,
    followers: "12k",
       bgColor: "#e0f2fe", // light blue
  },

  {
    id: 2,
    name: "Riya Sharma",
    nickname: "@Riya_Sharma",
    gmail: "riyasharma@gmail.com",
    profileImage: "https://plus.unsplash.com/premium_photo-1739786995552-0a2ccfa62ba5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8",
    backgroundImage: "https://plus.unsplash.com/premium_photo-1764109992308-1a9548dbe38e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D",
    posts: 400,
    following: 80,
    followers: "5k",
    bgColor: "#fce7f3", // light pink
  },

  {
    id: 3,
    name: "Sahil Verma",
    nickname: "@Sahil_Verma",
    gmail: "sahilverma@gmail.com",
    profileImage: "https://images.unsplash.com/photo-1750535135704-f9a5dba67e46?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
    backgroundImage: "https://images.unsplash.com/photo-1721331762508-13fe0743499f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D",
    posts: 700,
    following: 50,
    followers: "8k",
    bgColor: "#fef9c3", // light yellow
  },

  {
    id: 4,
    name: "Neha Gupta",
    nickname: "@Neha_Gupta",
    gmail: "nehagupta@gmail.com",
    profileImage: "https://images.unsplash.com/photo-1740252117027-4275d3f84385?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNhcnRvb24lMjBwcm9maWxlJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    backgroundImage: "https://plus.unsplash.com/premium_photo-1754549889374-cb84136706fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE0fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D",
    posts: 550,
    following: 120,
    followers: "10k",
     bgColor: "#ede9fe", // light purple
  },

  {
    id: 5,
    name: "Aman Singh",
    nickname: "@Aman_Singh",
    gmail: "amansingh@gmail.com",
    profileImage: "https://images.unsplash.com/photo-1740252117013-4fb21771e7ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
    backgroundImage: "https://images.unsplash.com/photo-1760978631834-a8e470f5554a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDF8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D",
    posts: 300,
    following: 60,
    followers: "6k",
     bgColor: "#dcfce7", // light green
  },

  {
    id: 6,
    name: "Pooja Kumari",
    nickname: "@Pooja_Kumari",
    gmail: "poojakumari@gmail.com",
    profileImage: "https://plus.unsplash.com/premium_photo-1739786996040-32bde1db0610?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
    backgroundImage: "https://images.unsplash.com/photo-1740175541716-ba5561127a72?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D",
    posts: 900,
    following: 150,
    followers: "15k",
      bgColor: "#fee2e2", // light red
  }
];
  return (
    <div className='h-full w-full bg-zinc-200 p-10 flex justify-around flex-wrap gap-5.5'>
     
     {profiles.map((data) => (
     <Card 
     name = {data.name}
     nickname = {data.nickname}
     profileImage = {data.profileImage}
     backgroundImage = {data.backgroundImage}
     post = {data.posts}
     following = {data.following}
     followers = {data.followers}
     bgColor ={data.bgColor}
     />
     ))}
    </div>
  )
}

export default App