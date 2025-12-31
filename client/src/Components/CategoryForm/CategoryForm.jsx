import React, { useState, useContext } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import assets from '../../assets/assets.js';
import { toast } from 'react-hot-toast';
import { AppContext } from '../../Context/AppContext.jsx';
import { addCategory } from '../../Service/CategoryService.js';

function CategoryForm() {
  const { setCategories } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  
  const [data, setData] = useState({
    name: '',
    description: '',
    bgColor: '#ffffff'
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  

    if (!image) {
      toast.error('Image is required ⚠️');
      setLoading(false);
      return;
    }
      setLoading(true);

    // ✅ match backend field names
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('description', data.description);
    formData.append('bgColor', data.bgColor);
    formData.append('image', image);

    try {
      const response = await addCategory(formData);

      if (response.status === 201) {
        setCategories((prev) => [...prev, response.data]);
        toast.success('Category added successfully 🎉');

        // reset form
        setData({
          name: '',
          description: '',
          bgColor: '#ffffff'
        });
        setImage(null);
      } else {
        toast.error('Failed to add category ❌');
      }
    } catch (error) {
      console.error('Error adding category:', error);
      toast.error('An error occurred while adding the category ⚠️');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-3">
      <div className="row justify-content-center">
        <div className="col-md-12">
          <div className="card">
            <div className="card-body">
              <form onSubmit={onSubmitHandler}>
                {/* Image Upload */}
                <div className="mb-3 text-center">
                  <label htmlFor="image" className="form-label">
                    <img
                      src={image ? URL.createObjectURL(image) : assets.upload}
                      alt="Preview"
                      className="img-thumbnail"
                      style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                    />
                  </label>
                  <input
                    type="file"
                    id="image"
                    className="form-control d-none"
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </div>

                {/* Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Category Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Enter category name"
                    onChange={onChangeHandler}
                    value={data.name}
                    required
                  />
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Description</label>
                  <textarea
                    rows="5"
                    name="description"
                    className="form-control"
                    id="description"
                    placeholder="Description Content"
                    onChange={onChangeHandler}
                    value={data.description}
                    required
                  />
                </div>

                {/* Background Color */}
                <div className="mb-3">
                  <label htmlFor="bgColor" className="form-label">Background Color</label>
                  <br />
                  <input
                    type="color"
                    name="bgColor"
                    id="bgColor"
                    onChange={onChangeHandler}
                    value={data.bgColor}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-warning w-100"
                >
                  {loading ? 'Loading...' : 'Submit'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryForm;
