import axios from 'axios';



export const addCategory = async (formData) => {
  return await axios.post('http://localhost:8080/admin/categories', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const deleteCategory = async (categoryId) => {
  return await axios.delete(`http://localhost:8080/admin/categories/${categoryId}` 
    ,{ headers:{'Authorization':`Bearer ${localStorage.getItem("token")}`}} );
};


export const fetchCategories = async () => {
  const token = localStorage.getItem("token"); // or from context
  return await axios.get("http://localhost:8080/categories", {
    headers: {
      Authorization: `Bearer ${token}`,
      Authorization: `Bearer ${localStorage.getItem("token")}`,

    },
  });
};

