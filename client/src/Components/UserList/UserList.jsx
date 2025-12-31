import React, { useState } from 'react';
import { deleteUser } from '../../Service/UserService';
import { toast } from 'react-hot-toast';

function UserList({ users, setUsers }) {
    const [searchTerm, setSearchTerm] = useState("");

    // Filter users based on search input
    const filteredUsers = (users || []).filter(user =>
        (user.name || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Delete user handler
    const deleteByUserId = async (id) => {
        console.log("Deleting user with ID:", id); // Debug
        try {
            await deleteUser(id);
            // Update local state safely
            setUsers((prevUsers) => (prevUsers || []).filter(user => user.userId === undefined ? true : user.userId !== id));
            toast.success("User deleted successfully");
        } catch (e) {
            console.error("Error deleting user:", e);
            toast.error("Failed to delete user. Please try again later.");
        }
    };

    return (
        <div
            className="category-list-container"
            style={{ height: "100vh", overflowY: "auto", overflowX: "hidden" }}
        >
            {/* Search bar */}
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by keyword..."
                        onChange={(e) => setSearchTerm(e.target.value)}
                        value={searchTerm}
                    />
                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>
                </div>
            </div>

            {/* User list */}
            <div className="row g-3 pe-2">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                        <div key={user.userId} className="col-12">
                            <div className="card p-3 bg-dark">
                                <div className="d-flex align-items-center justify-content-between">
                                    <div>
                                        <h5 className="mb-1 text-white">{user.name}</h5>
                                        <p className="mb-0 text-white-50">
                                            {user.email || "No email"}
                                        </p>
                                    </div>
                                    <div>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteByUserId(user.userId)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-white mt-4">
                        No users found 🔍
                    </p>
                )}
            </div>
        </div>
    );
}

export default UserList;
