import React, { use, useState } from "react";
import { AuthContext } from "../../Auth/AuthContext";
import { Link } from "react-router";

const Profile = () => {
  const { user } = use(AuthContext);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [message, setMessage] = useState("");

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!user) return;

    try {
      updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });
      setMessage("Profile updated successfully!");
      setEditMode(false);
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };
  return (
    <div>
      <div className="w-96 mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold mb-4">My Profile</h2>

        {!editMode ? (
          <div className="text-center flex flex-col">
            <img
              src={user?.photoURL || "https://via.placeholder.com/150"}
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold">{user?.displayName}</h3>
            <p className="text-gray-500">{user?.email}</p>
            <button
              className="btn btn-neutral mt-4"
              onClick={() => setEditMode(true)}
            >
              Update Profile
            </button>
            <Link to="/">
              <button className="btn btn-neutral mt-4">Back</button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleUpdateProfile} className="flex flex-col gap-3">
            <label className="font-semibold">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input input-bordered w-full"
              required
            />

            <label className="font-semibold">Photo URL</label>
            <input
              type="text"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              className="input input-bordered w-full"
            />

            <button type="submit" className="btn btn-primary mt-3">
              Save Changes
            </button>
            <button
              type="button"
              className="btn btn-outline mt-2"
              onClick={() => setEditMode(false)}
            >
              Cancel
            </button>
          </form>
        )}

        {message && <p className="text-green-500 mt-3">{message}</p>}
      </div>
    </div>
  );
};

export default Profile;
