"use client";

import { useState } from "react";

export default function TeacherPage() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [video, setVideo] = useState(null);
  const [visibility, setVisibility] = useState("public");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success"); // success or error

  const handleSubmit = async () => {
    if (!name || !video) {
      setMessageType("error");
      return setMessage("Name and Video are required!");
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("bio", bio);
    formData.append("visibility", visibility);
    formData.append("video", video);

    const res = await fetch("/api/video/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (res.ok) {
      setMessageType("success");
      setMessage(data.message);
      setName("");
      setBio("");
      setVideo(null);
      setVisibility("public");
    } else {
      setMessageType("error");
      setMessage(data.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
          Teacher Dashboard
        </h1>
        <p className="text-gray-600 mb-4 text-center">
          Upload your profile and video content. Set visibility to public or private.
        </p>

        <div className="flex flex-col space-y-4">
          <label className="font-semibold text-gray-700">Full Name</label>
          <input
            className="p-3 border border-gray-300 rounded-md bg-gray-50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="font-semibold text-gray-700">Bio</label>
          <textarea
            className="p-3 border border-gray-300 rounded-md bg-gray-50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
            placeholder="Write a short bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <label className="font-semibold text-gray-700">Video Upload</label>
          <input
            className="p-2"
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
          />
          {video && <p className="text-sm text-gray-600">Selected: {video.name}</p>}

          <label className="font-semibold text-gray-700">Visibility</label>
          <select
            className="p-3 border border-gray-300 rounded-md w-full bg-gray-50 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition-colors"
            onClick={handleSubmit}
          >
            Upload Video
          </button>

          {message && (
            <p
              className={`mt-4 text-center font-semibold ${
                messageType === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
