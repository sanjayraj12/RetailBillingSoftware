import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext.jsx';
import { toast } from 'react-hot-toast';
import { deleteItem } from '../../Service/ItemService.js';

function ItemList() {
  const { itemsData, setItemsData } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Filter items safely
  const filteredItems = (itemsData || []).filter((item) =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Remove an item
  const removeItem = async (itemId) => {
    if (!itemId) return toast.error("Invalid item ID ⚠️");

    try {
      const response = await deleteItem(itemId);

      if (response.status === 204 || response.status === 200) {
        const updatedItems = itemsData.filter((item) => item.itemId !== itemId);
        setItemsData(updatedItems);
        toast.success("Item deleted successfully ✅");
      } else {
        toast.error("Unable to delete item ❌");
      }
    } catch (err) {
      console.error("Error deleting item:", err);
      toast.error("An error occurred while deleting the item ⚠️");
    }
  };

  return (
    <div
      className="item-list-container"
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

      {/* 🗂 Item cards */}
      <div className="row g-3 pe-2">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <div className="col-12" key={item.itemId || index}>
              <div className="card p-3 bg-dark">
                <div className="d-flex align-items-center">
                  {/* 🖼️ Item image */}
                  <div className="me-3">
                    <img
                      src={item.imgUrl || "https://via.placeholder.com/60"}
                      alt={item.name || "Item"}
                      style={{
                        width: "60px",
                        height: "60px",
                        borderRadius: "10px",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  {/* 🧾 Item details */}
                  <div className="flex-grow-1">
                    <h6 className="mb-1 text-white">{item.name}</h6>
                    <p className="mb-0 text-white">
                      Category: {item.categoryName || "Unknown"}
                    </p>
                    <span className="badge rounded-pill text-bg-warning">
                      ₹{item.price}
                    </span>
                  </div>

                  {/* 🗑️ Delete button */}
                  <div>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeItem(item.itemId)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-white mt-4">
            No items found 🔍
          </p>
        )}
      </div>
    </div>
  );
}

export default ItemList;
