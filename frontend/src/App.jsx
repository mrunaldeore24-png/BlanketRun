import Shelters from "./pages/Shelters";
import Donations from "./pages/Donations";
import Volunteers from "./pages/Volunteers";
import { useState } from "react";
import Deliveries from "./pages/Deliveries";
import SmartMatching from "./pages/SmartMatching.jsx";
import {
  Heart,
  Package,
  Users,
  Truck,
  LayoutDashboard,
  Plus,
  ArrowUpRight,
  MapPin,
  Clock,
  HandHeart,
  Menu,
  X,
  Leaf,
  Sparkles,
} from "lucide-react";

import "./App.css";

const initialDonations = [
  {
    id: 1,
    item: "Blankets",
    quantity: 120,
    location: "Dhule Collection Center",
    status: "Available",
  },
  {
    id: 2,
    item: "Jackets",
    quantity: 65,
    location: "Nashik Collection Center",
    status: "Available",
  },
  {
    id: 3,
    item: "Sweaters",
    quantity: 42,
    location: "Pune Collection Center",
    status: "Available",
  },
];

const initialRequests = [
  {
    id: 1,
    shelter: "Hope Community Shelter",
    location: "Dhule, Maharashtra",
    item: "Blankets",
    quantity: 80,
    fulfilledQuantity: 0,
    priority: "Urgent",
    status: "Pending",
  },
  {
    id: 2,
    shelter: "Helping Hands Foundation",
    location: "Nashik, Maharashtra",
    item: "Jackets",
    quantity: 45,
    fulfilledQuantity: 0,
    priority: "High",
    status: "Pending",
  },
  {
    id: 3,
    shelter: "Winter Care Home",
    location: "Pune, Maharashtra",
    item: "Sweaters",
    quantity: 30,
    fulfilledQuantity: 0,
    priority: "Normal",
    status: "Fulfilled",
  },
];

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Donations", icon: Package },
  { name: "Shelters", icon: Heart },
  { name: "Volunteers", icon: Users },
  { name: "Deliveries", icon: Truck },
  { name: "Smart Matching", icon: Sparkles },
];

function App() {
  const [active, setActive] = useState("Overview");
  const [donations, setDonations] = useState(initialDonations);
  const [requests, setRequests] = useState(initialRequests);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = donations.reduce(
    (sum, donation) => sum + donation.quantity,
    0
  );

  function addDonation() {
    const item = window.prompt("Enter item name:");
    if (!item) return;

    const quantity = Number(window.prompt("Enter quantity:"));
    if (!Number.isInteger(quantity) || quantity <= 0) {
      window.alert("Please enter a valid positive quantity.");
      return;
    }

    setDonations((previous) => [
      ...previous,
      {
        id: Date.now(),
        item,
        quantity,
        location: "New Collection Center",
        status: "Available",
      },
    ]);
  }
  function approveMatch(match) {
  const donation = donations.find(
    (item) => item.id === match.donationId
  );

  const request = requests.find(
    (item) => item.id === match.requestId
  );

  if (!donation || !request || donation.status !== "Available") {
    window.alert("This match is no longer available.");
    return;
  }

  const remainingStock = Number(donation.quantity);
  const alreadyFulfilled = Number(request.fulfilledQuantity || 0);
  const remainingNeed = Number(request.quantity) - alreadyFulfilled;

  const approvedQuantity = Math.min(
    match.quantity,
    remainingStock,
    remainingNeed
  );

  if (approvedQuantity <= 0) {
    window.alert("No quantity is available to approve.");
    return;
  }

  setDonations((previous) =>
    previous.map((item) =>
      item.id === match.donationId
        ? {
            ...item,
            quantity: item.quantity - approvedQuantity,
            status:
              item.quantity - approvedQuantity === 0
                ? "Unavailable"
                : "Available",
          }
        : item
    )
  );

  setRequests((previous) =>
    previous.map((item) => {
      if (item.id !== match.requestId) return item;

      const fulfilledQuantity =
        Number(item.fulfilledQuantity || 0) + approvedQuantity;

      return {
        ...item,
        fulfilledQuantity,
        status:
          fulfilledQuantity >= item.quantity
            ? "Fulfilled"
            : "Partially Fulfilled",
      };
    })
  );
}

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Heart size={23} fill="currentColor" />
          </div>
          <div>
            <h2>BlanketRun</h2>
            <span>WINTER RELIEF NETWORK</span>
          </div>
          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="winter-card">
            <div className="winter-icon">
              <HandHeart size={22} />
            </div>
            <h3>Spread warmth this winter.</h3>
            <p>Small acts of kindness make a big difference.</p>
          </div>
          <div className="profile">
            <div className="avatar">B</div>
            <div>
              <strong>Relief Coordinator</strong>
              <span>Demo workspace</span>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            Workspace <span>/</span> {active}
          </div>
          <div className="topbar-right">
            <span className="live-dot" />
            <span>Demo environment</span>
          </div>
        </header>

        <div className="page-container">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">
                <Leaf size={15} /> WINTER RELIEF INITIATIVE
              </div>
              <h1>
                {active === "Overview"
                  ? "Warmth starts with you."
                  : active}
              </h1>
              <p>
                {active === "Overview"
                  ? "A little warmth can change someone's entire winter."
                  : `Manage and coordinate ${active.toLowerCase()} across the relief network.`}
              </p>
            </div>
            <button className="primary-button" onClick={addDonation}>
              <Plus size={18} />
              Add donation
            </button>
          </section>
          {active === "Overview" ? (
          <>

          <section className="hero-banner">
            <div className="hero-content">
              <span className="hero-tag">OUR MISSION</span>
              <h2>Every blanket counts.<br />Every delivery brings warmth.</h2>
              <p>
                Connecting generous donors, dedicated volunteers, and
                communities that need warmth.
              </p>
              <button
                className="hero-button"
                onClick={() => setActive("Donations")}
              >
                Explore donations <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="hero-decoration">
              <div className="hero-circle circle-one" />
              <div className="hero-circle circle-two" />
              <HandHeart size={100} strokeWidth={1.1} />
            </div>
          </section>
          
            </>
) : active === "Donations" ? (
  <Donations
    donations={donations}
    onAddDonation={addDonation}
  />
): active === "Shelters" ? (
  <Shelters
    requests={requests}
    setRequests={setRequests}
  />
): active === "Volunteers" ? (
  <Volunteers />
): active === "Deliveries" ? (
  <Deliveries />
) : active === "Smart Matching" ? (
  <SmartMatching
    donations={donations}
    requests={requests}
    onApproveMatch={approveMatch}
  />
): (
  <div className="panel coming-soon">
    <h3>{active} management</h3>
    <p>This section is coming soon.</p>
  </div>
)}

          <section className="stats-grid">
            <StatCard
              icon={Package}
              label="Items in inventory"
              value={totalItems.toLocaleString("en-IN")}
              note="Demo inventory"
            />
            <StatCard
              icon={Heart}
              label="Shelter requests"
              value="24"
              note="Demo requests"
            />
            <StatCard
              icon={Truck}
              label="Deliveries"
              value="12"
              note="Demo deliveries"
            />
            <StatCard
              icon={Users}
              label="Volunteers"
              value="86"
              note="Demo volunteers"
            />
          </section>

          <section className="content-grid">
            <div className="panel donations-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent donations</h3>
                  <p>Available winter essentials</p>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActive("Donations")}
                >
                  View all <ArrowUpRight size={15} />
                </button>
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
                    {donations.slice(0, 5).map((donation) => (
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
                        <td>{donation.location}</td>
                        <td>
                          <span className="status-pill">
                            {donation.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="demo-note">
                Sample data for demonstration. No real donations are recorded.
              </p>
            </div>

            <div className="panel mission-panel">
              <div className="mission-icon">
                <Heart size={22} />
              </div>
              <h3>One community.<br />One warmer winter.</h3>
              <p>
                BlanketRun brings every part of winter relief together in
                one coordinated network.
              </p>
              <div className="mission-divider" />
              <div className="mission-detail">
                <MapPin size={17} />
                <span>Built for community-led relief</span>
              </div>
              <div className="mission-detail">
                <Clock size={17} />
                <span>Transparent delivery tracking</span>
              </div>
            </div>
          </section>

          <footer>
            <span>BlanketRun © 2026</span>
            <span>Powered by community kindness <Heart size={13} /></span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon">
          <Icon size={19} />
        </div>
      </div>
      <h2>{value}</h2>
      <span className="stat-note">{note}</span>
    </div>
  );
}

export default App;
