import React from "react";

function Card({name,nickname,profileImage,backgroundImage,post,following,followers,bgColor}) {
  return (
    <div className="border-2 border-white h-110 w-90 rounded-2xl p-2 relative bg-zinc-200 shadow-xl">
      <div className=" bg-cover h-30 rounded-2xl " style={{backgroundImage:`url(${backgroundImage})`}}></div>
      <div className="bg-white  rounded-full h-25 w-25 absolute inset-y-20 inset-x-10 bg-cover bg-center">
        <img
          src={profileImage}
          alt="profileImage"
          className="h-full rounded-full rotate-180 "
        />
      </div>
      <div className="  h-73 rounded-2xl mt-2 p-2" style={{backgroundColor: bgColor }}>
        <button className="bg-blue-100  font-bold text-sm ml-55 px-1.5 cursor-pointer rounded-sm  shadow-2xl">
          Edit Profile
        </button>
        <div className="py-2 flex justify-between items-center ">
          <div id="name">
            <h1 className="text-2xl font-bold">{name}</h1>
            <h4 className="text-gray-400">{nickname}</h4>
          </div>
          <div id="follow" className=" flex gap-2.5">
            <button className="bg-zinc-900 text-white text-lg px-2 rounded-md cursor-pointer">
              Follow
            </button>
            <button className="bg-gray-100 text-black text-lg font-medium px-2 rounded-md cursor-pointer">
              MSG
            </button>
          </div>
        </div>
        <div id="about">
          <h1 className="font-bold">About</h1>
          <div className="text-gray-400">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos,
            porro!. dolor sit amet Lorem ipsum dolor sit amet.
          </div>
        </div>
        <div id="interaction" className="flex justify-around text-center mt-2">
          <h1 className="text-3xl">
            {post}
            <br />
            <h5 className="text-sm text-gray-400">Post</h5>
          </h1>
          <h1 className="text-3xl">
            {following}
            <br />
            <h5 className="text-sm text-gray-400">Following</h5>
          </h1>
          <h1 className="text-3xl">
            {followers}
            <br />
            <h5 className="text-sm text-gray-400">Followers</h5>
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Card;
