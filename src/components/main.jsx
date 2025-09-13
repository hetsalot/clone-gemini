import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { Context } from "../context/context";
import { marked } from "marked";
const Main = () => {
  const {
    onSent,
    showResult,
    setInput,
    input,
    recentPrompt,
    resultData,
    loading,
    chatHistory,
    setChatHistory,
  } = useContext(Context);

  return (
    <div className="main flex-1 min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <div className="nav flex justify-between items-center text-2xl text-gray-500 px-6 py-4 font-medium bg-white shadow-md">
        <p>Gemini</p>
        <img src={assets.user_icon} className="rounded-full w-10 h-10" />
      </div>

      {/* Content */}
      <div className="main-container flex-1 p-4">
        {!showResult ? (
          <div className="flex flex-col items-center justify-center">
            {/* Greeting */}
            <div className="greet flex flex-col items-center pb-10">
              <p className="text-5xl font-bold bg-gradient-to-r from-indigo-500 to-red-500 text-transparent bg-clip-text">
                Hello, User.
              </p>
              <p className="text-2xl text-gray-400 font-medium">
                How can I assist you today?
              </p>
            </div>

            {/* Cards */}
            <div className="cards grid grid-cols-2 gap-4 w-full">
              <div className="card bg-gray-200 p-4 rounded-2xl flex flex-col justify-between items-center text-gray-600 hover:shadow-lg transition-all cursor-pointer">
                <p>Suggest some places to visit this Diwali</p>
                <img
                  src={assets.compass_icon}
                  className="w-12 h-12 bg-gray-50 rounded-full p-2"
                />
              </div>
              <div className="card bg-gray-200 p-4 rounded-2xl flex flex-col justify-between items-center text-gray-600 hover:shadow-lg transition-all cursor-pointer">
                <p>Give me a good business idea</p>
                <img
                  src={assets.bulb_icon}
                  className="w-12 h-12 bg-gray-50 rounded-full p-2"
                />
              </div>
              <div className="card bg-gray-200 p-4 rounded-2xl flex flex-col justify-between items-center text-gray-600 hover:shadow-lg transition-all cursor-pointer">
                <p>Brainstorm good team building activities</p>
                <img
                  src={assets.message_icon}
                  className="w-12 h-12 bg-gray-50 rounded-full p-2"
                />
              </div>
              <div className="card bg-gray-200 p-4 rounded-2xl flex flex-col justify-between items-center text-gray-600 hover:shadow-lg transition-all cursor-pointer">
                <p>Improve the readability of this code</p>
                <img
                  src={assets.code_icon}
                  className="w-12 h-12 bg-gray-50 rounded-full p-2"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="result max-h-[70vh] p-6 text-gray-700 overflow-y-auto scrollbar-none ">
            {/* User Query Section */}
            <div className="result-title flex items-center gap-3 border-b pb-3 mb-4">
              <img
                src={assets.user_icon}
                className="w-10 h-10 rounded-full shadow-md"
                alt="User"
              />
              <p className="text-lg font-medium text-gray-800">
                {recentPrompt}
              </p>
            </div>

            {/* Gemini AI Response */}
            <div className="result-data flex gap-4 items-start">
              <img
                src={assets.gemini_icon}
                className="w-12 h-12 rounded-full "
                alt="Gemini AI"
              />
              {loading ? (
                <div className="loading w-full flex flex-col gap-2">
                  <div className="animate-pulse h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="animate-pulse h-4 bg-gray-300 rounded w-5/6"></div>
                  <div className="animate-pulse h-4 bg-gray-300 rounded w-2/3"></div>
                </div>
              ) : (
                <div className="text-gray-600 bg-gray-100 p-4 rounded-lg shadow-sm w-full">
                  <p
                    dangerouslySetInnerHTML={{
                      __html: marked.parse(resultData),
                    }}
                    className="leading-relaxed"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Input Container */}
      <div
        className={`input-container shadow-md border-t border-gray-300 flex items-center justify-center bg-gray-50
        }`}
      >
        <div className="w-2/3 flex items-center p-4">
          <input
            type="text"
            className="flex-1 p-3 rounded-l-full border border-gray-300 outline-none text-gray-600"
            placeholder="Enter a prompt here"
            onChange={(e) => setInput(e.target.value)}
            value={input}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (e.shiftKey) {
                  e.preventDefault();
                  setInput((prev) => prev + "\n");
                } else {
                  e.preventDefault();
                  onSent(input);
                }
              }
            }}
          />
          <button
            onClick={() => onSent(input)}
            className="bg-indigo-200 text-gray-600 px-6 py-3 rounded-r-full hover:bg-indigo-300 transition-all flex flex-row gap-1 items-center justify-center cursor-pointer"
          >
            Send{<img src={assets.send_icon} className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Main;
