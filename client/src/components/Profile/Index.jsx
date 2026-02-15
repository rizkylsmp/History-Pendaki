import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/auth");
  }, [user, navigate]);

  if (!user) return null;

  const { name, email, picture } = user.result;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Banner */}
        <div className="h-36 bg-gradient-to-r from-6 to-3 relative">
          <div className="absolute -bottom-14 left-8">
            {picture ? (
              <img
                src={picture}
                alt={name}
                className="w-28 h-28 rounded-full ring-4 ring-white object-cover shadow-lg"
              />
            ) : (
              <div className="w-28 h-28 rounded-full ring-4 ring-white bg-6 flex items-center justify-center text-2 font-bold text-4xl shadow-lg">
                {name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="pt-18 pb-8 px-8">
          <h1 className="text-2xl font-bold text-1">{name}</h1>
          <p className="text-9 text-sm mt-1">{email}</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoCard
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              }
              label="Name"
              value={name}
            />
            <InfoCard
              icon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              }
              label="Email"
              value={email}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// eslint-disable-next-line react/prop-types
const InfoCard = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 bg-5 rounded-xl px-4 py-3">
    <div className="text-6">{icon}</div>
    <div>
      <p className="text-xs text-9 font-medium">{label}</p>
      <p className="text-sm text-1 font-semibold">{value}</p>
    </div>
  </div>
);

export default Profile;
