import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { getAllSourceCodes, deleteSourceCode, logoutAdmin } from '../../firebase/services';
import { FaPlus, FaEdit, FaTrash, FaSignOutAlt } from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadCodes();
  }, []);

  const loadCodes = async () => {
    try {
      const data = await getAllSourceCodes();
      setCodes(data);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa source code này?')) {
      try {
        await deleteSourceCode(id);
        loadCodes();
      } catch (error) {
        alert('Lỗi khi xóa: ' + error.message);
      }
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    navigate('/admin/login');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND' 
    }).format(price);
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard">
      <div className="dashboard-header">
        <h1>Quản lý Source Code</h1>
        <div className="header-actions">
          <Link to="/admin/add" className="btn btn-primary">
            <FaPlus /> Thêm Source Code
          </Link>
          <button onClick={handleLogout} className="btn btn-secondary">
            <FaSignOutAlt /> Đăng xuất
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Đang tải...</div>
      ) : (
        <div className="codes-table">
          <table>
            <thead>
              <tr>
                <th>Hình ảnh</th>
                <th>Tên</th>
                <th>Giá</th>
                <th>Công nghệ</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {codes.map(code => (
                <tr key={code.id}>
                  <td>
                    <img src={code.images?.[0]} alt={code.title} className="table-img" />
                  </td>
                  <td>{code.title}</td>
                  <td>{formatPrice(code.price)}</td>
                  <td>
                    {code.techStack?.slice(0, 2).join(', ')}
                    {code.techStack?.length > 2 && '...'}
                  </td>
                  <td>
                    <div className="action-btns">
                      <Link to={`/admin/edit/${code.id}`} className="btn-icon btn-edit">
                        <FaEdit />
                      </Link>
                      <button onClick={() => handleDelete(code.id)} className="btn-icon btn-delete">
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </div>
  );
};

export default Dashboard;
