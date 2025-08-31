import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterFrom';
import { useNavigate } from 'react-router-dom';

const Auth = ({login, logout}) => {
  const [currentView, setCurrentView] = useState('login');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    // login();

    // Simulate API call
    setTimeout(() => {
      if (formData.email && formData.password) {
        setMessage('เข้าสู่ระบบสำเร็จ! ✨');
        navigate("/");
        // In real app: localStorage.setItem('token', data.token);
      } else {
        setMessage('กรุณากรอกข้อมูลให้ครบถ้วน');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    // login();

    setTimeout(() => {
    if (formData.username && formData.email && formData.password) {
        setMessage('สมัครสมาชิกสำเร็จ! 🎉');
      } else {
        setMessage('กรุณากรอกข้อมูลให้ครบถ้วน');
      }
      setIsLoading(false);
    }, 1000);
  };

  const clearMessage = () => setMessage('');

  return currentView === 'login'
  ? <LoginForm
      formData={formData}
      handleInputChange={handleInputChange}
      handleLogin={handleLogin}
      isLoading={isLoading}
      message={message}
      setCurrentView={setCurrentView}
      clearMessage={clearMessage}
      setFormData={setFormData}
    />
  : <RegisterForm
      formData={formData}
      handleInputChange={handleInputChange}
      handleRegister={handleRegister}
      isLoading={isLoading}
      message={message}
      setCurrentView={setCurrentView}
      clearMessage={clearMessage}
      setFormData={setFormData}
    />;
};

export default Auth;