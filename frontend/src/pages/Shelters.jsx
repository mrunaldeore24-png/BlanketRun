
import { useState } from "react";
import { Plus, MapPin, ClipboardList, X } from "lucide-react";

const initialRequests = [
  {
    id: 1,
    shelter: "Hope Community Shelter",
    location: "Dhule, Maharashtra",
    item: "Blankets",
    quantity: 80,
    priority: "Urgent",
    status: "Pending",
  },
  {
    id: 2,
    shelter: "Helping Hands Foundation",
    location: "Nashik, Maharashtra",
    item: "Jackets",
    quantity: 45,
    priority: "High",
    status: "Pending",
  },
  {
    id: 3,
    shelter: "Winter Care Home",
    location: "Pune, Maharashtra",
    item: "Sweaters",
    quantity: 30,
    priority: "Normal",
    status: "Fulfilled",
  },
];

function Shelters({ requests, setRequests }) {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({
    shelter: "",
    location: "",
    item: "Blankets",
    quantity: "",
    priority: "Normal",
  });

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function submitRequest(event) {
    event.preventDefault();

    const quantity = Number(form.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      window.alert("Enter a valid positive quantity.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      ...form,
      quantity,
      status: "Pending",
    };

    setRequests((previous) => [newRequest, ...previous]);
    setForm({
      shelter: "",
      location: "",
      item: "Blankets",
      quantity: "",
      priority: "Normal",
    });
    setShowForm(false);
  }

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((request) => request.status === filter);

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  return (
    <div className="feature-page">
      <div className="feature-heading">
        <div>
          <span className="eyebrow">COMMUNITY NEEDS</span>
          <h2>Shelter requests</h2>
          <p>Understand what local shelters need this winter.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> New request
        </button>
      </div>

      <div className="inventory-summary">
        <div>
          <span>Total requests</span>
          <h2>{requests.length}</h2>
        </div>
        <div>
          <span>Awaiting support</span>
          <h2>{pendingCount}</h2>
        </div>
        <div>
          <span>Fulfilled requests</span>
          <h2>{requests.length - pendingCount}</h2>
        </div>
      </div>

      {showForm && (
        <div className="panel request-form-panel">
          <div className="panel-heading">
            <div>
              <h3>Create a shelter request</h3>
              <p>Enter the shelter's winter essentials requirement.</p>
            </div>
            <button
              className="icon-button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={submitRequest} className="request-form">
            <label>
              Shelter name
              <input
                name="shelter"
                value={form.shelter}
                onChange={updateForm}
                placeholder="e.g. Hope Community Shelter"
                required
              />
            </label>

            <label>
              Location
              <input
                name="location"
                value={form.location}
                onChange={updateForm}
                placeholder="e.g. Dhule, Maharashtra"
                required
              />
            </label>

            <label>
              Item needed
              <select
                name="item"
                value={form.item}
                onChange={updateForm}
              >
                <option>Blankets</option>
                <option>Jackets</option>
                <option>Sweaters</option>
                <option>Other winter essentials</option>
              </select>
            </label>

            <label>
              Quantity required
              <input
                name="quantity"
                type="number"
                min="1"
                step="1"
                value={form.quantity}
                onChange={updateForm}
                placeholder="Enter quantity"
                required
              />
            </label>

            <label>
              Priority
              <select
                name="priority"
                value={form.priority}
                onChange={updateForm}
              >
                <option>Normal</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </label>

            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button">
                <Plus size={16} /> Submit request
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="panel inventory-panel">
        <div className="panel-heading">
          <div>
            <h3>All shelter requests</h3>
            <p>Track community requirements and fulfillment.</p>
          </div>

          <select
            className="filter-select"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Fulfilled</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>SHELTER</th>
                <th>ITEM NEEDED</th>
                <th>QUANTITY</th>
                <th>PRIORITY</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>
                    <div className="shelter-name">
                      <div className="item-icon">
                        <ClipboardList size={17} />
                      </div>
                      <div>
                        <strong>{request.shelter}</strong>
                        <span>
                          <MapPin size={11} /> {request.location}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>{request.item}</td>
                  <td>{request.quantity}</td>
                  <td>
                    <span
                      className={`priority-pill ${request.priority.toLowerCase()}`}
                    >
                      {request.priority}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status-pill ${
                        request.status === "Fulfilled" ? "fulfilled" : ""
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="demo-note">
          Sample shelter requests. New entries are currently stored in browser memory.
        </p>
      </div>
    </div>
  );
}

export default Shelters;
