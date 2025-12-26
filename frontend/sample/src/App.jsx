import React, { useRef, useState, useEffect } from "react";
import axios from "axios";

const styles = {
  container: {
    marginLeft:"185px",
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },
  input: {
    width: "90%",
    padding: "10px",
    marginBottom: "12px",
    marginLeft: "25px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    marginLeft: "350px",
    padding: "10px 18px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "0.3s"
  },
  cancelBtn: {
    padding: "10px 18px",
    backgroundColor: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginLeft: "10px",
    transition: "0.3s"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  },
  th: {
    border: "1px solid #ddd",
    padding: "10px",
    backgroundColor: "#f4f4f4"
  },
  td: {
    border: "1px solid #ddd",
    padding: "10px",
    textAlign: "center"
  },
  iconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    margin: "0 5px",
    transition: "0.3s"
  },
  icon: {
    width: "22px",
    height: "22px"
  }
};

const App = () => {
  const firstnameRef = useRef();
  const lastnameRef = useRef();
  const usernameRef = useRef();
  const phoneRef = useRef();
  const emailRef = useRef();
  const genderRef = useRef();
  const passwordRef = useRef();

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const getUsers = async () => {
    const res = await axios.get("http://127.0.0.1:5000/getuser");
    setUsers(res.data.data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      firstname: firstnameRef.current.value,
      lastname: lastnameRef.current.value,
      username: usernameRef.current.value,
      phonenumber: phoneRef.current.value,
      email: emailRef.current.value,
      gender: genderRef.current.value,
      password: passwordRef.current.value
    };

    if (editId) {
      await axios.put(`http://127.0.0.1:5000/updateuser/${editId}`, data);
      setEditId(null);
    } else {
      await axios.post("http://127.0.0.1:5000/addusers", data);
    }

    clearForm();
    getUsers();
  };

  const editUser = (user) => {
    setEditId(user.id);
    firstnameRef.current.value = user.firstname;
    lastnameRef.current.value = user.lastname;
    usernameRef.current.value = user.username;
    phoneRef.current.value = user.phonenumber;
    emailRef.current.value = user.email;
    genderRef.current.value = user.gender;
    passwordRef.current.value = user.password;
  };

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`http://127.0.0.1:5000/deleteuser/${id}`);
      getUsers();
    }
  };

  const clearForm = () => {
    firstnameRef.current.value = "";
    lastnameRef.current.value = "";
    usernameRef.current.value = "";
    phoneRef.current.value = "";
    emailRef.current.value = "";
    genderRef.current.value = "";
    passwordRef.current.value = "";
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>
        {editId ? "Update User" : "Register User"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input style={styles.input} placeholder="First Name" ref={firstnameRef} required />
        <input style={styles.input} placeholder="Last Name" ref={lastnameRef} required />
        <input style={styles.input} placeholder="Username" ref={usernameRef} required />
        <input style={styles.input} placeholder="Phone Number" ref={phoneRef} />
        <input style={styles.input} placeholder="Email" ref={emailRef} required />
        <input style={styles.input} placeholder="Gender" ref={genderRef} />
        <input style={styles.input} type="password" placeholder="Password" ref={passwordRef} required />

        <button
          style={styles.button}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
        >
          {editId ? "Update" : "Register"}
        </button>

        {editId && (
          <button
            type="button"
            style={styles.cancelBtn}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#5a6268")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#6c757d")}
            onClick={() => {
              setEditId(null);
              clearForm();
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Username</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Phone</th>
            <th style={styles.th}>Gender</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={styles.td}>{user.id}</td>
              <td style={styles.td}>{user.firstname} {user.lastname}</td>
              <td style={styles.td}>{user.username}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>{user.phonenumber}</td>
              <td style={styles.td}>{user.gender}</td>
              <td style={styles.td}>
                <button
                  style={styles.iconBtn}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  onClick={() => editUser(user)}
                >
                  <img src="https://cdn-icons-png.flaticon.com/512/1828/1828911.png" style={styles.icon} />
                </button>

                <button
                  style={styles.iconBtn}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  onClick={() => deleteUser(user.id)}
                >
                  <img src="https://cdn-icons-png.flaticon.com/512/1214/1214428.png" style={styles.icon} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
