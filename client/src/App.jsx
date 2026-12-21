
import { useState, useEffect } from "react";
import {
  Package,
  LayoutDashboard,
  Plus,
  Search,
  Trash2,
  Edit,
  X,
} from "lucide-react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    category: "",
    price: "",
    quantity: "",
  };

  const [form, setForm] = useState(emptyForm);

  const loadProducts = async () => {
    try {
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      ...form,
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
    };

    try {
      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        await addProduct(productData);
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      quantity: String(product.quantity),
    });

    setEditingId(product._id);
    setShowForm(true);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredProducts = products.filter((p) =>
    `${p.name} ${p.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
  const lowStock = products.filter((p) => p.quantity <= 5).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2><Package size={25} /> StockEase</h2>
        <p className="menu-title">MENU</p>

        <div className="menu-item active">
          <LayoutDashboard size={19} /> Dashboard
        </div>

        <div className="menu-item">
          <Package size={19} /> Inventory
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Inventory Dashboard</h1>
            <p>Manage your products and stock in one place.</p>
          </div>

          <button
            className="add-btn"
            onClick={() => {
              if (showForm) {
                handleCancel();
              } else {
                setEditingId(null);
                setForm(emptyForm);
                setShowForm(true);
              }
            }}
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Cancel" : "Add Product"}
          </button>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>

          <div className="stat-card">
            <span>Total Stock Units</span>
            <h2>{totalStock}</h2>
          </div>

          <div className="stat-card">
            <span>Low Stock Items</span>
            <h2>{lowStock}</h2>
          </div>
        </section>

        {showForm && (
          <form className="product-form" onSubmit={handleSubmit}>
            <h2>
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>

            <input
              placeholder="Product name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Category"
              required
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            />

            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              required
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <input
              type="number"
              min="0"
              step="1"
              placeholder="Quantity"
              required
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: e.target.value })
              }
            />

            <button className="add-btn" type="submit">
              {editingId ? "Update Product" : "Save Product"}
            </button>
          </form>
        )}

        <section className="inventory">
          <div className="inventory-header">
            <h2>Recent Inventory</h2>

            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="error">{error}</p>}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="empty">
                      Loading products...
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty">
                      No products found. Add your first product!
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price.toFixed(2)}</td>
                      <td>{product.quantity}</td>

                      <td>
                        <span
                          className={
                            product.quantity <= 5 ? "low" : "good"
                          }
                        >
                          {product.quantity <= 5
                            ? "Low Stock"
                            : "In Stock"}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            title="Edit product"
                            onClick={() => handleEdit(product)}
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            className="delete-btn"
                            title="Delete product"
                            onClick={() =>
                              handleDeleteProduct(product._id)
                            }
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
