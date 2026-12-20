
import { useState } from "react";
import { Truck, Package, User, CheckCircle2 } from "lucide-react";

const initialDeliveries = [
  {
    id: "BR-001",
    item: "Blankets",
    quantity: 30,
    from: "Dhule Collection Center",
    to: "Hope Community Shelter",
    volunteer: "Aarav Patil",
    status: "Pending",
    priority: "Urgent",
  },
  {
    id: "BR-002",
    item: "Jackets",
    quantity: 20,
    from: "Nashik Collection Center",
    to: "Helping Hands Foundation",
    volunteer: "Ananya Sharma",
    status: "Picked Up",
    priority: "High",
  },
  {
    id: "BR-003",
    item: "Sweaters",
    quantity: 15,
    from: "Pune Collection Center",
    to: "Winter Care Home",
    volunteer: "Rohan Deshmukh",
    status: "Delivered",
    priority: "Normal",
  },
];

const statusOptions = ["Pending", "Claimed", "Picked Up", "Delivered"];

export default function Deliveries() {
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const [filter, setFilter] = useState("All");

  function updateStatus(id, newStatus) {
    setDeliveries((previous) =>
      previous.map((delivery) =>
        delivery.id === id
          ? { ...delivery, status: newStatus }
          : delivery
      )
    );
  }

  const filteredDeliveries =
    filter === "All"
      ? deliveries
      : deliveries.filter((delivery) => delivery.status === filter);

  const pending = deliveries.filter(
    (delivery) => delivery.status === "Pending"
  ).length;

  const inProgress = deliveries.filter(
    (delivery) =>
      delivery.status === "Claimed" || delivery.status === "Picked Up"
  ).length;

  const completed = deliveries.filter(
    (delivery) => delivery.status === "Delivered"
  ).length;

  return (
    <div className="feature-page">
      <div className="feature-heading">
        <div>
          <span className="eyebrow">LOGISTICS & TRACKING</span>
          <h2>Delivery management</h2>
          <p>
            Coordinate winter essentials from collection points to shelters.
          </p>
        </div>
      </div>

      <div className="inventory-summary">
        <div>
          <span>Pending deliveries</span>
          <h2>{pending}</h2>
        </div>
        <div>
          <span>In progress</span>
          <h2>{inProgress}</h2>
        </div>
        <div>
          <span>Successfully delivered</span>
          <h2>{completed}</h2>
        </div>
      </div>

      <div className="delivery-progress-panel panel">
        <div className="panel-heading">
          <div>
            <h3>Delivery progress</h3>
            <p>Overview of the current delivery workflow.</p>
          </div>
          <Truck size={22} color="#54795a" />
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${
                deliveries.length
                  ? (completed / deliveries.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>

        <p className="progress-caption">
          {completed} of {deliveries.length} demo deliveries completed
        </p>
      </div>

      <div className="panel inventory-panel delivery-list-panel">
        <div className="panel-heading">
          <div>
            <h3>All deliveries</h3>
            <p>Track assignments and update delivery progress.</p>
          </div>

          <select
            className="filter-select"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="delivery-list">
          {filteredDeliveries.map((delivery) => (
            <div className="delivery-card" key={delivery.id}>
              <div className="delivery-card-top">
                <div>
                  <span className="delivery-id">{delivery.id}</span>
                  <h3>{delivery.item}</h3>
                  <span className="delivery-quantity">
                    <Package size={13} /> {delivery.quantity} items
                  </span>
                </div>

                <span
                  className={`status-pill delivery-status ${delivery.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {delivery.status}
                </span>
              </div>

              <div className="delivery-route">
                <div className="route-point">
                  <span className="route-dot pickup-dot" />
                  <div>
                    <span>COLLECTION POINT</span>
                    <strong>{delivery.from}</strong>
                  </div>
                </div>

                <div className="route-line" />

                <div className="route-point">
                  <span className="route-dot destination-dot" />
                  <div>
                    <span>DESTINATION SHELTER</span>
                    <strong>{delivery.to}</strong>
                  </div>
                </div>
              </div>

              <div className="delivery-card-footer">
                <div className="delivery-volunteer">
                  <User size={15} />
                  <span>{delivery.volunteer}</span>
                </div>

                <div className="delivery-actions">
                  {delivery.status !== "Delivered" ? (
                    <select
                      className="filter-select"
                      value={delivery.status}
                      onChange={(event) =>
                        updateStatus(delivery.id, event.target.value)
                      }
                      aria-label={`Update status for ${delivery.id}`}
                    >
                      {statusOptions
                        .filter(
                          (status) =>
                            statusOptions.indexOf(status) >=
                            statusOptions.indexOf(delivery.status)
                        )
                        .map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <span className="completed-label">
                      <CheckCircle2 size={15} /> Completed
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredDeliveries.length === 0 && (
            <div className="empty-state">
              No deliveries found for this status.
            </div>
          )}
        </div>
      </div>

      <p className="demo-note">
        These are sample deliveries. Status changes are temporary and stored
        only in browser memory.
      </p>
    </div>
  );
}
