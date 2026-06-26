import { useRef, useState } from "react";
import Webcam from "react-webcam";

function Register() {
  const webcamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [message, setMessage] = useState("");

  // Start Camera
  const startCamera = () => {
    setCapturedImage(null);
    setMessage("");
    setCameraOn(true);
  };

  // Stop Camera
  const stopCamera = () => {
    if (webcamRef.current?.video?.srcObject) {
      webcamRef.current.video.srcObject
        .getTracks()
        .forEach((track) => track.stop());
    }

    setCameraOn(false);
  };

  // Capture Face
  const captureFace = () => {
    if (!webcamRef.current) return;

    const imageSrc = webcamRef.current.getScreenshot();

    if (!imageSrc) {
      setMessage("Unable to capture image.");
      return;
    }

    setCapturedImage(imageSrc);

    stopCamera();

    setMessage("Face captured successfully.");
  };

  const registerUser = () => {
    if (!capturedImage) {
      setMessage("Please capture your face first.");
      return;
    }

    // Later connect this with Python API
    console.log("Register User");

    setMessage("User Registered Successfully.");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center px-4">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-center text-slate-800">
          Face Registration
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Capture a clear image of your face for registration.
        </p>

        {!cameraOn && !capturedImage && (

          <div className="mt-10 text-center">

            <button
              onClick={startCamera}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Start Face Recognition
            </button>

          </div>

        )}

        {cameraOn && (

          <div className="mt-8">

            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{
                facingMode: "user",
              }}
              className="rounded-xl w-full border-4 border-blue-500"
            />

            <button
              onClick={captureFace}
              className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Capture Face
            </button>

          </div>

        )}

        {capturedImage && (

          <div className="mt-8">

            <h2 className="text-xl font-semibold text-center mb-4">
              Captured Face
            </h2>

            <img
              src={capturedImage}
              alt="Captured"
              className="mx-auto w-80 rounded-xl border-4 border-green-500 shadow-lg"
            />

            <div className="grid grid-cols-2 gap-4 mt-8">

              <button
                onClick={startCamera}
                className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold"
              >
                Retake Photo
              </button>

              <button
                onClick={registerUser}
                className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
              >
                Register User
              </button>

            </div>

          </div>

        )}

        {message && (

          <div className="mt-6">

            <p className="text-center text-lg font-semibold text-blue-700">
              {message}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Register;