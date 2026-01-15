import { createContext, useState } from "react";
import axios from "axios";


export const UsersContext = createContext({
    user: null,
    loginUser: async () => {},
});


export const UsersProvider = ({ children }) => {
    
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('userData');
        return saved ? JSON.parse(saved) : null;
    });

    const loginUser = async (values) => {
        
        const response = await axios.post("http://localhost:3000/users/login", values);
        
        
        const userData = response.data.user;
        localStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData); 
        
        return response; 
    };

    const logoutUser = () => {
    localStorage.removeItem('userData'); 
    setUser(null); 
    };

    const registerUser = async (values) => {
    
    const dataToSend = {
        ...values,
        nDni: Number(values.nDni)
    };
    
    delete dataToSend.confirmPassword;

    const response = await axios.post("http://localhost:3000/users/register", dataToSend);
    return response;
};

const createAppointment = async (appointmentData) => {
  try {
    
    const response = await axios.post("http://localhost:3000/appointments/schedule", appointmentData);
    return response.data; 
  } catch (error) {
    
    throw error;
  }
};

const cancelAppointment = async (appointmentId) => {
  try {
    const response = await axios.put(`http://localhost:3000/appointments/cancel/${appointmentId}`);
    return response.data;
  } catch (error) {
    throw error; 
  }
}

    const value = {
        user,
        loginUser,
        logoutUser,
        registerUser,
        createAppointment,
        cancelAppointment,
    };

    return (
        <UsersContext.Provider value={value}>
            {children}
        </UsersContext.Provider>
    );
};