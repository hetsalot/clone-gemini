import { createContext, useState } from "react";
import run from "../config/gemini"; // Ensure this function correctly returns a response

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [previousPrompt, setPreviousPrompt] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [chatHistory, setChatHistory] = useState([]); // Store chat history

  const onSent = async (prompt) => {
    // try {
    //   console.log("Sending prompt:", prompt);
    //   setLoading(true); // Set loading before API call
    //   let response = await run(prompt);
    //   console.log("Raw Response from API:", response);

    //   if (response && response.data) {
    //     console.log("Final Response:", response.data);
    //     setResultData(response.data);
    //   } else if (response && typeof response === "string") {
    //     console.log("Text Response:", response);
    //     setResultData(response); // Handle text responses
    //   } else {
    //     console.error("Unexpected response structure:", response);
    //     setResultData("Error: Unexpected response. Please try again."); // Provide user feedback
    //   }
    // } catch (error) {
    //   console.error("Error fetching from Gemini API:", error);
    //   setResultData(
    //     `Error: ${error.message || "An unexpected error occurred."}`
    //   ); // Provide user feedback
    // } finally {
    //   setLoading(false); // Set loading to false after API call (success or error)
    //   setShowResult(true); //show the result after the api call.
    // }
    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompt(input);
    const response = await run(input);
    setResultData(response);
    setLoading(false);
    setInput("");
  };

  const contextVal = {
    input,
    setInput,
    recentPrompt,
    setRecentPrompt,
    previousPrompt,
    setPreviousPrompt,
    showResult,
    setShowResult,
    loading,
    setLoading,
    resultData,
    setResultData,
    chatHistory,
    setChatHistory,
    onSent,
  };

  return (
    <Context.Provider value={contextVal}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
