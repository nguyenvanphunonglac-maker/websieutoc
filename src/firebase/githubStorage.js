const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;
const GITHUB_REPO = process.env.REACT_APP_GITHUB_REPO;
const GITHUB_BRANCH = process.env.REACT_APP_GITHUB_BRANCH || 'main';
const GITHUB_API = 'https://api.github.com';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Validate file
const validateFile = (file) => {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`File quá lớn. Tối đa ${MAX_FILE_SIZE / 1024 / 1024}MB`);
  }
  if (!file.type.startsWith('image/')) {
    throw new Error('File phải là hình ảnh');
  }
};

// Upload ảnh lên GitHub
export const uploadImageToGithub = async (file) => {
  try {
    // Validate file
    validateFile(file);

    // Đọc file thành base64
    const base64 = await fileToBase64(file);
    const fileName = `${Date.now()}_${file.name}`;
    const path = `images/${fileName}`;

    // Upload lên GitHub
    const response = await fetch(`${GITHUB_API}/repos/${GITHUB_REPO}/contents/${path}`, {
      method: 'PUT',
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `Upload image ${fileName}`,
        content: base64.split(',')[1], // Bỏ phần "data:image/...;base64,"
        branch: GITHUB_BRANCH
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = errorData.message || 'Upload thất bại';
      throw new Error(errorMessage);
    }

    const data = await response.json();
    // Trả về URL raw của ảnh
    return `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}/${path}`;
  } catch (error) {
    console.error('Lỗi upload ảnh:', error);
    throw error;
  }
};

// Chuyển file thành base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

// Xóa ảnh từ GitHub
export const deleteImageFromGithub = async (imageUrl) => {
  try {
    const urlParts = imageUrl.split('/');
    const fileName = urlParts[urlParts.length - 1];
    const path = `images/${fileName}`;

    // Lấy SHA của file
    const getResponse = await fetch(`${GITHUB_API}/repos/${GITHUB_REPO}/contents/${path}?ref=${GITHUB_BRANCH}`, {
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
      }
    });

    if (!getResponse.ok) {
      if (getResponse.status === 404) {
        console.warn(`File không tìm thấy: ${path}`);
        return true;
      }
      const errorData = await getResponse.json();
      throw new Error(`Không thể lấy file: ${errorData.message}`);
    }

    const fileData = await getResponse.json();

    // Xóa file
    const deleteResponse = await fetch(`${GITHUB_API}/repos/${GITHUB_REPO}/contents/${path}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: `Delete image ${fileName}`,
        sha: fileData.sha,
        branch: GITHUB_BRANCH
      })
    });

    if (!deleteResponse.ok) {
      const errorData = await deleteResponse.json();
      throw new Error(`Xóa thất bại: ${errorData.message}`);
    }

    return true;
  } catch (error) {
    console.error('Lỗi xóa ảnh:', error);
    throw error;
  }
};
