import { useRef, useState } from "react";
import Webcam from "react-webcam";
import React from 'react'
import "../App.css"

function App() {
  const webcamRef = useRef(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const [capturedImage, setCapturedImage] = useState(null);
  const [message, setMessage] = useState("");

  const captureFace = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    if (!imageSrc) {
      setMessage("Please start camera first.");
      return;
    }

    setCapturedImage(imageSrc);
    setMessage("Face captured successfully.");
  };

  const handleRegister = () => {
    if (!name || !mobile || !email || !capturedImage) {
      setMessage("Please fill all fields and capture face.");
      return;
    }

    const userData = {
      name,
      mobile,
      email,
      faceImage: capturedImage,
    };

    localStorage.setItem("registeredUser", JSON.stringify(userData));

    setMessage("Registration Successful!");
  };

  const handleUnlock = () => {
    const user = JSON.parse(localStorage.getItem("registeredUser"));

    if (!user) {
      setMessage("No registered user found.");
      return;
    }

    if (!capturedImage) {
      setMessage("Please capture face first.");
      return;
    }

    if (user.faceImage === capturedImage) {
      setMessage(`Welcome ${user.name}! Face Verified.`);
    } else {
      setMessage("Face Not Recognized.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="w-full max-w-2xl bg-gray-700 rounded-2xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Facial Recognition System
        </h1>

        <div className="space-y-5">

          <div>
            <label className="block text-white font-semibold mb-2">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">
              Mobile Number
            </label>

            <input
              type="text"
              placeholder="Enter Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">
              Email ID
            </label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>

        <div className="mt-8">
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="w-full rounded-xl border-4 border-gray-300"
          />
        </div>

        <button
          onClick={captureFace}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg font-semibold"
        >
          Capture Face
        </button>

        {capturedImage && (
          <div className="mt-8 text-center">

            <h3 className="text-white text-xl font-semibold mb-4">
              Captured Image
            </h3>

            <img
              src={capturedImage}
              alt="Captured Face"
              className="mx-auto w-72 rounded-xl border-4 border-green-500 shadow-lg"
            />

          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mt-8">

          <button
            onClick={handleRegister}
            className="bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-lg font-bold"
          >
            Register
          </button>

          <button
            onClick={handleUnlock}
            className="bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-lg font-bold"
          >
            Unlock
          </button>

        </div>

        {message && (
          <p className="mt-6 text-center text-lg font-semibold text-white">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default App;