
import { useState } from "react";
import { Plus, Users, MapPin, Phone, X } from "lucide-react";

const initialVolunteers = [
  {
    id: 1,
    name: "Aarav Patil",
    location: "Dhule, Maharashtra",
    phone: "9000000001",
    availability: "Available",
    skills: "Pickup and delivery",
  },
  {
    id: 2,
    name: "Ananya Sharma",
    location: "Nashik, Maharashtra",
    phone: "9000000002",
    availability: "On Assignment",
    skills: "Sorting and delivery",
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    location: "Pune, Maharashtra",
    phone: "9000000003",
    availability: "Available",
    skills: "Transportation",
  },
];

function Volunteers() {
  const [volunteers, setVolunteers] = useState(initialVolunteers);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({
    name: "",
    location: "",
    phone: "",
    skills: "Pickup and delivery",
  });

  function updateForm(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function registerVolunteer(event) {
    event.preventDefault();

    const newVolunteer = {
      id: Date.now(),
      ...form,
      availability: "Available",
    };

    setVolunteers((previous) => [newVolunteer, ...previous]);

    setForm({
      name: "",
      location: "",
      phone: "",
      skills: "Pickup and delivery",
    });

    setShowForm(false);
  }

  function toggleAvailability(id) {
    setVolunteers((previous) =>
      previous.map((volunteer) => {
        if (volunteer.id !== id) return volunteer;

        return {
          ...volunteer,
          availability:
            volunteer.availability === "Available"
              ? "Unavailable"
              : "Available",
        };
      })
    );
  }

  const filteredVolunteers =
    filter === "All"
      ? volunteers
      : volunteers.filter((volunteer) => volunteer.availability === filter);

  const availableCount = volunteers.filter(
    (volunteer) => volunteer.availability === "Available"
  ).length;

  const assignmentCount = volunteers.filter(
    (volunteer) => volunteer.availability === "On Assignment"
  ).length;

  return (
    <div className="feature-page">
      <div className="feature-heading">
        <div>
          <span className="eyebrow">COMMUNITY SUPPORT</span>
          <h2>Volunteer network</h2>
          <p>Coordinate the people bringing warmth to communities.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Register volunteer
        </button>
      </div>

      <div className="inventory-summary">
        <div>
          <span>Total volunteers</span>
          <h2>{volunteers.length}</h2>
        </div>
        <div>
          <span>Available</span>
          <h2>{availableCount}</h2>
        </div>
        <div>
          <span>On assignment</span>
          <h2>{assignmentCount}</h2>
        </div>
      </div>

      {showForm && (
        <div className="panel request-form-panel">
          <div className="panel-heading">
            <div>
              <h3>Register a volunteer</h3>
              <p>Add contact and availability information.</p>
            </div>

            <button
              className="icon-button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={19} />
            </button>
          </div>

          <form className="request-form" onSubmit={registerVolunteer}>
            <label>
              Full name
              <input
                name="name"
                value={form.name}
                onChange={updateForm}
                placeholder="Enter full name"
                required
              />
            </label>

            <label>
              Location
              <input
                name="location"
                value={form.location}
                onChange={updateForm}
                placeholder="City, Maharashtra"
                required
              />
            </label>

            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                pattern="[0-9]{10}"
                maxLength="10"
                value={form.phone}
                onChange={updateForm}
                placeholder="10-digit mobile number"
                required
              />
            </label>

            <label>
              Volunteer skills
              <select
                name="skills"
                value={form.skills}
                onChange={updateForm}
              >
                <option>Pickup and delivery</option>
                <option>Sorting and delivery</option>
                <option>Transportation</option>
                <option>Collection management</option>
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
                <Plus size={16} /> Register
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="panel inventory-panel">
        <div className="panel-heading">
          <div>
            <h3>Registered volunteers</h3>
            <p>Manage volunteer availability.</p>
          </div>

          <select
            className="filter-select"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option>All</option>
            <option>Available</option>
            <option>Unavailable</option>
            <option>On Assignment</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>VOLUNTEER</th>
                <th>CONTACT</th>
                <th>SKILLS</th>
                <th>AVAILABILITY</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredVolunteers.map((volunteer) => (
                <tr key={volunteer.id}>
                  <td>
                    <div className="shelter-name">
                      <div className="volunteer-avatar">
                        {volunteer.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <strong>{volunteer.name}</strong>
                        <span>
                          <MapPin size={11} />
                          {volunteer.location}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="location-cell">
                      <Phone size={12} />
                      {volunteer.phone}
                    </span>
                  </td>

                  <td>{volunteer.skills}</td>

                  <td>
                    <span
                      className={`status-pill ${
                        volunteer.availability === "On Assignment"
                          ? "assignment"
                          : volunteer.availability === "Unavailable"
                          ? "unavailable"
                          : ""
                      }`}
                    >
                      {volunteer.availability}
                    </span>
                  </td>

                  <td>
                    {volunteer.availability !== "On Assignment" && (
                      <button
                        className="text-button"
                        onClick={() => toggleAvailability(volunteer.id)}
                      >
                        {volunteer.availability === "Available"
                          ? "Set unavailable"
                          : "Set available"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {filteredVolunteers.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No volunteers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="demo-note">
          Sample volunteer information. Use fictional details during testing.
        </p>
      </div>
    </div>
  );
}

export default Volunteers;
