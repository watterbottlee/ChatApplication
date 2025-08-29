import React from "react";

export const JoinCreateForm = ({ detail, onChange, onJoin, onCreate, chatIcon }) => {
  return (
    <>
      <style jsx>{`
        .form-input {
          background: rgba(64, 64, 64, 0.8);
          border: 1px solid rgba(115, 115, 115, 1);
          transition: all 0.3s ease;
        }
        .form-input:focus {
          background: rgba(64, 64, 64, 1);
          border-color: #06b6d4;
          box-shadow: 0 0 0 2px rgba(6, 182, 212, 0.2);
        }
        .btn-join {
          background: rgba(34, 197, 94, 0.9);
          transition: all 0.3s ease;
        }
        .btn-join:hover {
          background: rgba(34, 197, 94, 1);
          box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
        }
        .btn-create {
          background: rgba(6, 182, 212, 0.9);
          transition: all 0.3s ease;
        }
        .btn-create:hover {
          background: rgba(6, 182, 212, 1);
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
        }
      `}</style>
      
      <div className="flex flex-col gap-6">
        <div className="text-center">
          <img src={chatIcon} alt="Chat icon" className="w-24 mx-auto filter drop-shadow-lg" />
          <h1 className="mt-4 text-2xl font-semibold text-balance text-white">
            Join Room / Create Room
          </h1>
        </div>
        
        <div className="flex flex-col gap-5">
          <div>
            <label htmlFor="userName" className="block font-medium mb-2 text-gray-300">
              Your name
            </label>
            <input
              id="userName"
              name="userName"
              type="text"
              value={detail.userName}
              onChange={onChange}
              placeholder="Enter your name"
              className="form-input w-full rounded-full px-4 py-3 text-white placeholder-gray-400 outline-none"
            />
          </div>
          
          <div>
            <label htmlFor="roomId" className="block font-medium mb-2 text-gray-300">
              Room ID / New Room ID
            </label>
            <input
              id="roomId"
              name="roomId"
              type="text"
              value={detail.roomId}
              onChange={onChange}
              placeholder="Enter the room id"
              className="form-input w-full rounded-full px-4 py-3 text-white placeholder-gray-400 outline-none"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block font-medium mb-2 text-gray-300">
              Enter password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={detail.password}
              onChange={onChange}
              placeholder="Enter the password"
              className="form-input w-full rounded-full px-4 py-3 text-white placeholder-gray-400 outline-none"
            />
          </div>
          
          <div className="flex justify-center gap-4 pt-2">
            <button 
              onClick={onJoin} 
              className="btn-join px-6 py-3 rounded-full text-white font-medium"
            >
              Join Room
            </button>
            <button 
              onClick={onCreate} 
              className="btn-create px-6 py-3 rounded-full text-white font-medium"
            >
              Create Room
            </button>
          </div>
        </div>
      </div>
    </>
  );
};