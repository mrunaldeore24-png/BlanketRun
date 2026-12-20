
import { useState } from "react";

import {
  Sparkles,
  ArrowRight,
  Package,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

export default function SmartMatching({
  donations,
  requests,
  onApproveMatch,
}) {
  const [results, setResults] = useState(null);
  const [approvedMatchIds, setApprovedMatchIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Call the AWS Lambda matching API
  async function previewMatches() {
    setIsLoading(true);
    setError("");
    setResults(null);

    try {
      const priorityScore = {
        Urgent: 3,
        High: 2,
        Normal: 1,
      };

      // Get available donations
      const availableDonations = donations
        .filter((donation) => donation.status === "Available")
        .map((donation) => ({
          ...donation,
          remaining: Number(donation.quantity),
        }));

      // Get active shelter requests
      const activeRequests = requests
        .filter(
          (request) =>
            request.status === "Pending" ||
            request.status === "Partially Fulfilled"
        )
        .map((request) => ({
          ...request,
          remaining:
            Number(request.quantity) -
            Number(request.fulfilledQuantity || 0),
        }))
        .filter((request) => request.remaining > 0);

      // Process urgent requests first
      activeRequests.sort(
        (a, b) =>
          (priorityScore[b.priority] || 0) -
          (priorityScore[a.priority] || 0)
      );

      const matches = [];

      // Send matching requests to AWS Lambda
      for (const request of activeRequests) {
        for (const donation of availableDonations) {
          if (request.remaining <= 0) {
            break;
          }

          if (
            donation.item.toLowerCase() !==
            request.item.toLowerCase()
          ) {
            continue;
          }

          if (donation.remaining <= 0) {
            continue;
          }

          const response = await fetch("/api/match", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              donation: {
                item: donation.item,
                quantity: donation.remaining,
              },
              request: {
                item: request.item,
                quantity: request.remaining,
                priority: request.priority,
              },
            }),
          });

          if (!response.ok) {
            throw new Error(
              `AWS Lambda request failed: ${response.status}`
            );
          }

          const result = await response.json();

          if (result.matched) {
            const allocated = Number(result.matchedQuantity);

            // Validate Lambda allocation before updating preview
            if (
              !Number.isFinite(allocated) ||
              allocated <= 0 ||
              allocated > donation.remaining ||
              allocated > request.remaining
            ) {
              throw new Error("Invalid allocation returned by Lambda.");
            }

            matches.push({
              donationId: donation.id,
              requestId: request.id,
              item: result.item,
              shelter: request.shelter,
              collectionPoint: donation.location,
              quantity: allocated,
              priority: result.priority,
              reasons: [
                "Same item category verified by Lambda",
                `${result.priority} priority request`,
                "Available quantity verified by Lambda",
              ],
            });

            // Update temporary quantities to avoid over-allocation
            donation.remaining -= allocated;
            request.remaining -= allocated;
          }
        }
      }

      setResults({
        matches,
        unmatchedRequests: activeRequests
          .filter((request) => request.remaining > 0)
          .map((request) => ({
            id: request.id,
            shelter: request.shelter,
            item: request.item,
            quantityNeeded: request.remaining,
            priority: request.priority,
          })),
      });
    } catch (err) {
      console.error("Matching API error:", err);

      setError(
        err.message || "Unable to connect to AWS Lambda."
      );
    } finally {
      setIsLoading(false);
    }
  }

  // Approve a suggested allocation
  function handleApprove(match) {
    const matchKey = `${match.requestId}-${match.donationId}`;

    if (approvedMatchIds.includes(matchKey)) {
      return;
    }

    setApprovedMatchIds((previous) => [
      ...previous,
      matchKey,
    ]);

    onApproveMatch(match);

    // Clear old suggestions after approval
    setResults(null);
  }

  const totalAllocated = results
    ? results.matches.reduce(
        (sum, match) => sum + match.quantity,
        0
      )
    : 0;

  const availableDonations = donations.filter(
    (donation) => donation.status === "Available"
  );

  const activeRequests = requests.filter(
    (request) =>
      request.status === "Pending" ||
      request.status === "Partially Fulfilled"
  );

  return (
    <div className="feature-page">

      {/* Page heading */}
      <div className="feature-heading">
        <div>
          <span className="eyebrow">
            INTELLIGENT RESOURCE ALLOCATION
          </span>

          <h2>Smart donation matching</h2>

          <p>
            Match available winter essentials with shelter needs
            using transparent priority-based rules.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={previewMatches}
          disabled={isLoading}
        >
          <Sparkles size={17} />

          {isLoading
            ? "Contacting AWS Lambda..."
            : "Preview matches"}
        </button>
      </div>

      {/* API error message */}
      {error && (
        <div className="panel">
          <p style={{ color: "#c0392b" }}>
            <AlertCircle size={17} /> {error}
          </p>
        </div>
      )}

      {/* Inventory summary */}
      <div className="inventory-summary">
        <div>
          <span>Available donation records</span>
          <h2>{availableDonations.length}</h2>
        </div>

        <div>
          <span>Active shelter requests</span>
          <h2>{activeRequests.length}</h2>
        </div>

        <div>
          <span>Suggested items allocated</span>
          <h2>{totalAllocated}</h2>
        </div>
      </div>

      {!results ? (
        <div className="panel matching-empty">

          <div className="matching-icon">
            <Sparkles size={30} />
          </div>

          <h3>Ready to find the best matches?</h3>

          <p>
            Preview matches to prioritize urgent shelter needs
            and distribute available winter supplies.
          </p>

          <button
            className="primary-button"
            onClick={previewMatches}
            disabled={isLoading}
          >
            <Sparkles size={17} />

            {isLoading
              ? "Contacting AWS Lambda..."
              : "Generate matches"}

            {!isLoading && <ArrowRight size={17} />}
          </button>

        </div>
      ) : (
        <>

          {/* Suggested allocations */}
          <div className="panel matching-results">

            <div className="panel-heading">
              <div>
                <h3>Suggested allocations</h3>

                <p>
                  {results.matches.length} suggested matches
                  generated using AWS Lambda.
                </p>
              </div>

              <CheckCircle2 size={23} color="#54795a" />
            </div>

            {results.matches.length === 0 ? (
              <div className="empty-state">
                No compatible donation matches found.
              </div>
            ) : (
              results.matches.map((match, index) => {
                const matchKey =
                  `${match.requestId}-${match.donationId}`;

                return (
                  <div
                    className="match-card"
                    key={`${matchKey}-${index}`}
                  >

                    <div className="match-card-top">
                      <div>
                        <span className="delivery-id">
                          MATCH #{index + 1}
                        </span>

                        <h3>{match.item}</h3>
                      </div>

                      <span
                        className={`status-pill ${
                          match.priority === "Urgent"
                            ? "urgent"
                            : match.priority === "High"
                            ? "high"
                            : "normal"
                        }`}
                      >
                        {match.priority}
                      </span>
                    </div>

                    <div className="match-route">
                      <div>
                        <span>COLLECTION POINT</span>
                        <strong>
                          {match.collectionPoint}
                        </strong>
                      </div>

                      <ArrowRight size={19} />

                      <div>
                        <span>RECEIVING SHELTER</span>
                        <strong>{match.shelter}</strong>
                      </div>
                    </div>

                    <div className="match-quantity">
                      <Package size={18} />

                      <strong>
                        {match.quantity} items suggested
                      </strong>
                    </div>

                    <button
                      className="primary-button"
                      onClick={() => handleApprove(match)}
                      disabled={approvedMatchIds.includes(matchKey)}
                    >
                      <CheckCircle2 size={16} />

                      {approvedMatchIds.includes(matchKey)
                        ? "Already approved"
                        : "Approve allocation"}
                    </button>

                    <div className="match-reasons">
                      <span>WHY THIS MATCH?</span>

                      {match.reasons.map((reason) => (
                        <p key={reason}>
                          <CheckCircle2 size={14} />
                          {reason}
                        </p>
                      ))}
                    </div>

                  </div>
                );
              })
            )}
          </div>

          {/* Unfulfilled shelter needs */}
          <div className="panel matching-results">

            <div className="panel-heading">
              <div>
                <h3>Unfulfilled shelter needs</h3>

                <p>
                  Requests that still need winter supplies.
                </p>
              </div>

              <AlertCircle size={22} color="#b47b37" />
            </div>

            {results.unmatchedRequests.length === 0 ? (
              <p>
                All active shelter requests have been matched.
              </p>
            ) : (
              results.unmatchedRequests.map((request) => (
                <div
                  className="unmatched-card"
                  key={request.id}
                >
                  <div>
                    <strong>{request.shelter}</strong>

                    <p>
                      {request.item} · {request.quantityNeeded} still needed
                    </p>
                  </div>

                  <span>{request.priority}</span>
                </div>
              ))
            )}
          </div>

          {/* Recalculate */}
          <div className="matching-actions">
            <button
              className="secondary-button"
              onClick={previewMatches}
              disabled={isLoading}
            >
              <RefreshCw size={16} />

              {isLoading ? "Recalculating..." : "Recalculate"}
            </button>
          </div>

        </>
      )}

      <p className="demo-note">
        Matching decisions are processed by the locally running
        AWS Lambda function. Previewing does not reserve inventory.
        Approving an allocation updates the current application state.
      </p>

    </div>
  );
}
