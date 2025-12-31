import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext.jsx';
import './CategoryList.css';
import { toast } from 'react-hot-toast';
import { deleteCategory } from "../../Service/CategoryService.js";

function CategoryList() {
  const { categories, setCategories } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Safe filter — avoids .toLowerCase() on null
  const filteredCategories = (categories || []).filter((category) => {
    const name = category?.name || category?.categoryName || "";
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // ✅ Delete a category
  const handleDeleteCategory = async (categoryId) => {
    if (!categoryId) return toast.error("Invalid category ID ⚠️");

    try {
      const response = await deleteCategory(categoryId);

      if (response.status === 204 || response.status === 200) {
        const updatedCategories = categories.filter(
          (category) => category.categoryId !== categoryId
        );
        setCategories(updatedCategories);
        toast.success("Category deleted successfully ✅");
      } else {
        toast.error("Failed to delete category ❌");
      }
    } catch (error) {
      console.error(
        "Error deleting category:",
        error.response ? error.response.data : error.message
      );
      toast.error("An error occurred while deleting the category ⚠️");
    }
  };

  return (
    <div
      className="category-list-container"
      style={{ height: "100vh", overflowY: "auto", overflowX: "hidden" }}
    >
      {/* 🔍 Search bar */}
      <div className="row pe-2">
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by keyword..."
            id="keyword"
            name="keyword"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
          <span className="input-group-text bg-warning">
            <i className="bi bi-search"></i>
          </span>
        </div>
      </div>

      {/* 🗂 Category cards */}
      <div className="row g-3 pe-2">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, index) => {
            const name = category?.name || category?.categoryName || "Untitled";
            const bgColor = category?.bgColor || category?.bgcolor || "#241919ff";

            return (
              <div key={category.categoryId || index} className="col-12">
                <div className="card p-3" style={{ backgroundColor: bgColor }}>
                  <div className="d-flex align-items-center">
                    {/* Category image */}
                    <div style={{ marginRight: "15px" }}>
                      <img
                        src={category.imgUrl || "https://via.placeholder.com/60"}
                        alt={name}
                        className="category-image"
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "10px",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    {/* Category info */}
                    <div className="flex-grow-1">
                      <h5 className="mb-1 text-white">{name}</h5>
                      <p className="mb-0 text-white-50">
  {category.items ? `${category.items} item${category.items > 1 ? 's' : ''}` : "0 items"}
</p>

                    </div>

                    {/* Delete button */}
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCategory(category.categoryId)}
                      >
                        <i className="bi bi-trash" style={{ cursor: "pointer" }}></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-white mt-4">
            No categories found 🔍
          </p>
        )}
      </div>
    </div>
  );
}

export default CategoryList;
