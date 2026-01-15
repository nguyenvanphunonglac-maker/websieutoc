import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getSourceCodeById, updateSourceCode, uploadImage, deleteImage } from '../../firebase/services';
import { FaArrowLeft, FaTimes } from 'react-icons/fa';
import '../Admin/AddCode.css';

const EditCode = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    demoLink: '',
    techStack: ''
  });
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    loadCode();
  }, [id]);

  const loadCode = async () => {
    try {
      const data = await getSourceCodeById(id);
      setFormData({
        title: data.title,
        description: data.description,
        price: data.price,
        demoLink: data.demoLink || '',
        techStack: data.techStack?.join(', ') || ''
      });
      setExistingImages(data.images || []);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Validate file size
    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) { // 5MB
        alert(`${file.name} quá lớn (tối đa 5MB)`);
        return false;
      }
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} không phải hình ảnh`);
        return false;
      }
      return true;
    });

    setNewImages(validFiles);
    
    const previewUrls = validFiles.map(file => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const removeExistingImage = async (imageUrl) => {
    if (!window.confirm('Xóa ảnh này?')) return;

    try {
      await deleteImage(imageUrl);
      setExistingImages(existingImages.filter(img => img !== imageUrl));
    } catch (error) {
      alert('Lỗi xóa ảnh: ' + error.message);
    }
  };

  const removeNewImage = (index) => {
    setNewImages(newImages.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrls = [...existingImages];
      
      if (newImages.length > 0) {
        const newImageUrls = await Promise.all(
          newImages.map((img, index) => {
            setUploadProgress(prev => ({ ...prev, [index]: 'Đang upload...' }));
            return uploadImage(img).then(url => {
              setUploadProgress(prev => ({ ...prev, [index]: 'Hoàn thành' }));
              return url;
            }).catch(error => {
              setUploadProgress(prev => ({ ...prev, [index]: 'Lỗi: ' + error.message }));
              throw error;
            });
          })
        );
        imageUrls = [...imageUrls, ...newImageUrls];
      }

      await updateSourceCode(id, {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        demoLink: formData.demoLink,
        techStack: formData.techStack.split(',').map(t => t.trim()),
        images: imageUrls
      });

      alert('Cập nhật thành công!');
      navigate('/admin/dashboard');
    } catch (error) {
      alert('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
      setUploadProgress({});
    }
  };

  return (
    <div className="admin-form">
      <div className="form-header">
        <button onClick={() => navigate('/admin/dashboard')} className="back-btn">
          <FaArrowLeft /> Quay lại
        </button>
        <h1>Chỉnh sửa Source Code</h1>
      </div>

      <form onSubmit={handleSubmit} className="code-form">
        <div className="form-group">
          <label>Tên source code *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Mô tả *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Giá (VNĐ) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Link Demo</label>
            <input
              type="url"
              name="demoLink"
              value={formData.demoLink}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Công nghệ (phân cách bằng dấu phẩy) *</label>
          <input
            type="text"
            name="techStack"
            value={formData.techStack}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Hình ảnh hiện tại</label>
          <div className="image-previews">
            {existingImages.map((img, index) => (
              <div key={index} style={{ position: 'relative', display: 'inline-block' }}>
                <img src={img} alt={`Existing ${index + 1}`} />
                <button
                  type="button"
                  onClick={() => removeExistingImage(img)}
                  style={{
                    position: 'absolute',
                    top: '5px',
                    right: '5px',
                    background: 'rgba(255,0,0,0.7)',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '5px 10px',
                    borderRadius: '3px'
                  }}
                >
                  <FaTimes />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Thêm hình ảnh mới</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          <div className="image-previews">
            {previews.map((preview, index) => (
              <div key={index} style={{ position: 'relative', display: 'inline-block' }}>
                <img src={preview} alt={`New ${index + 1}`} />
                <button
                  type="button"
                  onClick={() => removeNewImage(index)}
                  style={{
                    position: 'absolute',
                    top: '5px',
                    right: '5px',
                    background: 'rgba(255,0,0,0.7)',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '5px 10px',
                    borderRadius: '3px'
                  }}
                >
                  <FaTimes />
                </button>
                {uploadProgress[index] && (
                  <div style={{
                    position: 'absolute',
                    bottom: '5px',
                    left: '5px',
                    right: '5px',
                    background: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    padding: '5px',
                    borderRadius: '3px',
                    fontSize: '12px'
                  }}>
                    {uploadProgress[index]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Đang cập nhật...' : 'Cập nhật'}
        </button>
      </form>
    </div>
  );
};

export default EditCode;
