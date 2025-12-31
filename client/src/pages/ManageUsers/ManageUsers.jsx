import React, { useEffect, useState } from 'react';
import './ManageUser.css';
import UserForm from '../../Components/UserForm/UserForm';
import UserList from '../../Components/UserList/UserList';
import { fetchUsers } from '../../Service/UserService';
import { toast } from 'react-hot-toast';

function ManageUsers() {
    const [users, setUsers] = useState([]); // initialize as empty array
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function loadUsers() {
            try {
                setLoading(true);
                const usersData = await fetchUsers(); // fetchUsers() returns data directly
                setUsers(usersData);
            } catch (error) {
                console.error("Error fetching users:", error);
                toast.error("Failed to fetch users. Please try again later.");
            } finally {
                setLoading(false);
            }
        }
        loadUsers();
    }, []);

    return (
        <div className='users-container text-light'>
            <div className="left-column">
                <UserForm setUsers={setUsers} />
            </div>
            <div className="right-column">
                <UserList users={users} setUsers={setUsers} loading={loading} />
            </div>
        </div>
    );
}

export default ManageUsers;
