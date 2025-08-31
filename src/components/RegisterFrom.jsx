const RegisterForm = ({
  formData,
  handleInputChange,
  handleRegister,
  isLoading,
  message,
  setCurrentView,
  clearMessage,
  setFormData
}) => (
  <div className="min-h-screen bg-gradient-to-br bg-gray-50 flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Blog Management</h1>
        <p className="text-gray-600">จัดการบทความของคุณได้อย่างง่ายดาย</p>
      </div>
      <div className="bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">สมัครสมาชิก</h2>
          <p className="text-gray-600">เข้าสู่ระบบหรือสมัครสมาชิกใหม่</p>
        </div>
        <div className="flex mb-6 bg-gray-50 rounded-xl p-1">
          <button
            type="button"
            onClick={() => {
              setCurrentView('login');
              clearMessage();
              setFormData({
                username: '',
                email: '',
                password: '',
              });
            }}
            className="flex-1 py-2 px-4 text-gray-600 font-medium hover:text-gray-800 transition-all cursor-pointer"
          >
            เข้าสู่ระบบ
          </button>
          <button
            type="button"
            className="flex-1 py-2 px-4 text-gray-800 bg-white rounded-lg shadow-sm font-medium transition-all cursor-pointer"
          >
            สมัครสมาชิก
          </button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ชื่อ
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="ชื่อของคุณ"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              อีเมล
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              รหัสผ่าน
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          {message && (
            <div className={`p-3 rounded-lg text-sm ${
              message.includes('สำเร็จ') 
                ? 'bg-green-100 text-green-700 border border-green-200' 
                : 'bg-red-100 text-red-700 border border-red-200'
            }`}>
              {message}
            </div>
          )}
          <button
            onClick={handleRegister}
            disabled={isLoading}
            className="w-full bg-gray-800 text-white py-3 px-4 rounded-xl font-medium hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                กำลังสมัครสมาชิก...
              </div>
            ) : (
              'สมัครสมาชิก'
            )}
          </button>
          <div className="text-center">
            <p className="text-sm text-gray-600">
              การสมัครสมาชิกแสดงว่าคุณยอมรับ{' '}
              <a href="#" className="text-blue-600 hover:underline">เงื่อนไขการใช้งาน</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default RegisterForm;