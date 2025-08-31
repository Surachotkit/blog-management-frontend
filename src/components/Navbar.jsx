import { Link } from 'react-router-dom';
import { MdOutlineLogout } from "react-icons/md";
// import { useAuth } from '../hooks/useAuth';
// import { useRouter } from '../hooks/useRouter';

const Navbar = () => {
//   const { user, logout } = useAuth();
//   const { navigate } = useRouter();

  const handleLogout = () => {
    // logout();
    // navigate('/');
  };

//   if (!user) return null;

  return (
    <nav className="bg-white border-gray-100 shadow border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl text-gray-800">
              <div className='font-bold'>Blog Management</div>
              <div className='text-sm'>จัดการบทความของคุณได้อย่างง่ายดาย</div>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* <span className="text-gray-700">สวัสดี, {user.username}</span> */}
            <span className="text-gray-700">สวัสดี, </span>
            <button
              onClick={handleLogout}
              className="border px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
                <Link to="/Auth" className='flex items-center gap-2'>

                <MdOutlineLogout />
                ออกจากระบบ
                </Link>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;