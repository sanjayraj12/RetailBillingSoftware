import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext';
import uploadImg from "../../assets/upload.png";
import toast from 'react-hot-toast';
import { addItem } from '../../Service/ItemService'; // ✅ make sure this file exists

function ItemForm() {
  const { categories, setItemsData, itemsData ,setCategories } = useContext(AppContext);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: "",
    categoryId: "",
    price: "",
    description: "",
  });

  // Update state on input change
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const onSubmitHandler = async (e) => {
  e.preventDefault();
  setLoading(true);

  if (!image) {
    toast.error("Select an image");
    setLoading(false);
    return;
  }

  const formData = new FormData();
  formData.append("item", new Blob([JSON.stringify(data)], { type: "application/json" }));
  formData.append("file", image);

  try {
    const response = await addItem(formData);

    if (response.status === 201) {
      const newItem = response.data || {};
      setItemsData([...(itemsData || []), newItem]);
      setCategories((prevCategories) =>
  prevCategories.map((category) =>
    category.categoryId === data.categoryId
      ? { ...category, items: (category.items || 0) + 1 }
      : category
  )
);

      toast.success("Item added successfully");

      setData({
        name: "",
        description: "",
        price: "",
        categoryId: ""
      });
      setImage(null);
    } else {
      toast.error("Unable to add item");
    }
  } catch (error) {
    console.error("Add item error:", error);
    toast.error("Unable to add item");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="item-form-container" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <div className="container mt-3">
        <div className="row justify-content-center">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <form onSubmit={onSubmitHandler}>
                  {/* Image upload */}
                  <div className="mb-3 text-center">
                    <label htmlFor="image" className="form-label">
                      <img
                        src={image ? URL.createObjectURL(image) : uploadImg}
                        alt="Placeholder"
                        className="img-thumbnail"
                        style={{ width: "150px", height: "150px", objectFit: "cover", cursor: "pointer" }}
                      />
                    </label>
                    <input
                      type="file"
                      id="image"
                      name="image"
                      className="form-control d-none"
                      onChange={(e) => setImage(e.target.files[0])}
                    />
                  </div>

                  {/* Item name */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Enter item name"
                      onChange={onChangeHandler}
                      value={data.name}
                    />
                  </div>

                  {/* Category select */}
                  <div className="mb-3">
                    <label htmlFor="categoryId" className="form-label">Category</label>
                    <select
                      className="form-select"
                      id="categoryId"
                      name="categoryId" // ✅ fixed name
                      onChange={onChangeHandler}
                      value={data.categoryId} // ✅ fixed value
                    >
                      <option value="">Select Category</option>
                      {categories.map((category, index) => (
                        <option key={index} value={category.categoryId}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">Price</label>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      className="form-control"
                      placeholder="₹200"
                      onChange={onChangeHandler}
                      value={data.price}
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">Description</label>
                    <textarea
                      rows="5"
                      name="description"
                      id="description"
                      className="form-control"
                      placeholder="Description content"
                      onChange={onChangeHandler}
                      value={data.description}
                    />
                  </div>

                  {/* Submit button */}
                  <button type="submit" className="btn btn-warning w-100" disabled={loading}>
                    {loading ? "Loading..." : "Save"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemForm;
