
import { useState } from "react";
import { Package, Plus, MapPin } from "lucide-react";

function Donations({ donations, onAddDonation }) {
  const [filter, setFilter] = useState("All");

  const filteredDonations =
    filter === "All"
      ? donations
      : donations.filter((donation) => donation.status === filter);

  const totalItems = donations.reduce(
    (sum, donation) => sum + donation.quantity,
    0
  );

  return (
    <div className="feature-page">
      <div className="feature-heading">
        <div>
          <span className="eyebrow">INVENTORY MANAGEMENT</span>
          <h2>Donation inventory</h2>
          <p>Keep track of winter essentials collected across locations.</p>
        </div>

        <button className="primary-button" onClick={onAddDonation}>
          <Plus size={18} /> Add donation
        </button>
      </div>

      <div className="inventory-summary">
        <div>
          <span>Total items collected</span>
          <h2>{totalItems.toLocaleString("en-IN")}</h2>
        </div>
        <div>
          <span>Donation entries</span>
          <h2>{donations.length}</h2>
        </div>
        <div>
          <span>Available entries</span>
          <h2>
            {donations.filter((item) => item.status === "Available").length}
          </h2>
        </div>
      </div>

      <div className="panel inventory-panel">
        <div className="panel-heading">
          <div>
            <h3>All donations</h3>
            <p>Review collected items and collection points.</p>
          </div>

          <select
            className="filter-select"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option>All</option>
            <option>Available</option>
            <option>Reserved</option>
            <option>Delivered</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ITEM</th>
                <th>QUANTITY</th>
                <th>COLLECTION POINT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredDonations.map((donation) => (
                <tr key={donation.id}>
                  <td>
                    <div className="item-cell">
                      <div className="item-icon">
                        <Package size={17} />
                      </div>
                      <strong>{donation.item}</strong>
                    </div>
                  </td>
                  <td>{donation.quantity}</td>
                  <td>
                    <span className="location-cell">
                      <MapPin size={13} />
                      {donation.location}
                    </span>
                  </td>
                  <td>
                    <span className="status-pill">{donation.status}</span>
                  </td>
                </tr>
              ))}

              {filteredDonations.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No donations found for this status.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="demo-note">
          Demo inventory only. Data is currently stored in browser memory.
        </p>
      </div>
    </div>
  );
}

export default Donations;
