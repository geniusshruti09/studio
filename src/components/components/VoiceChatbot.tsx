"use client";

import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const VoiceChatbot = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");

  let recognition: any;

  // Initialize browser SpeechRecognition API
  if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
    const SpeechRecognition = (window as any).webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN"; // 🔥 change to 'hi-IN' for Hindi, 'or-IN' for Odia
  }

  // Start listening
  const startRecording = () => {
    if (!recognition) {
      alert("Speech recognition not supported in this browser");
      return;
    }
    setIsRecording(true);
    recognition.start();

    recognition.onresult = async (event: any) => {
      const speechText = event.results[0][0].transcript;
      setTranscript(speechText);

      // Save speech to Firestore
      await addDoc(collection(db, "chats"), {
        question: speechText,
        createdAt: new Date(),
      });

      // Simulate AI chatbot response (replace with your AI API later)
      const fakeResponse = `AI Suggestion: Based on your query "${speechText}", we recommend checking crop price trends.`;
      setResponse(fakeResponse);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsRecording(false);
    };

    recognition.onend = () => setIsRecording(false);
  };

  return (
    <div className="p-4 border rounded-lg shadow-md w-full max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-2">🎤 Voice-to-Text Chatbot</h2>
      <button
        onClick={startRecording}
        className={`px-4 py-2 rounded ${
          isRecording ? "bg-red-500 text-white" : "bg-green-500 text-white"
        }`}
      >
        {isRecording ? "Listening..." : "Start Speaking"}
      </button>

      <div className="mt-4">
        <p><strong>Transcript:</strong> {transcript}</p>
        <p><strong>Response:</strong> {response}</p>
      </div>
    </div>
  );
};

export default VoiceChatbot;
