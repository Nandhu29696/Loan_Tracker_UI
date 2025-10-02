import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeOtpModal, verifyRegisterOtp, verifyLoginOtp, resendOtp } from "../features/auth/authSlice";

export default function OTPModal() {
  const dispatch = useDispatch();
  const { otpModal } = useSelector((state) => state.auth);
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);

  // Reset OTP + timer whenever popup opens
  useEffect(() => {
    if (otpModal.open) {
      setOtp("");
      setTimeLeft(300); // 5 mins in seconds
    }
  }, [otpModal.open, otpModal.email]);

  // Countdown effect
  useEffect(() => {
    if (!otpModal.open || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [otpModal.open, timeLeft]);

  const handleVerify = () => {
  if (!otp) return;

  if (otpModal.purpose === "register") {
    dispatch(verifyRegisterOtp({ email: otpModal.email, otp, purpose: "register" }));
  } else if (otpModal.purpose === "login") {
    dispatch(verifyLoginOtp({ email: otpModal.email, otp, purpose: "login" }));
  }
};

  const handleResend = () => {
    dispatch(resendOtp({ email: otpModal.email, purpose: otpModal.purpose }));
    setOtp("");
    setTimeLeft(300); // restart timer after resend
  };

  if (!otpModal.open) return null;

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
        <h2 className="text-lg font-semibold mb-2">Enter OTP</h2>
        <p className="text-sm mb-4">OTP sent to {otpModal.email}</p>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-3"
          placeholder="Enter OTP"
        />
        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
          <span>
            {timeLeft > 0
              ? `OTP valid for ${minutes}:${seconds}`
              : "OTP expired"}
          </span>
          <button
            onClick={handleResend}
            className="text-blue-600 hover:underline disabled:text-gray-400"
            disabled={timeLeft > 240} // e.g., allow resend only after 1min
          >
            Resend OTP
          </button>
        </div>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => dispatch(closeOtpModal())}
            className="bg-gray-200 px-3 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleVerify}
            disabled={!otp || timeLeft <= 0}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  );
}
