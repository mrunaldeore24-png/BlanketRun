const priorityScore = {
    Urgent: 3,
    High: 2,
    Normal: 1,
};

export function generateMatches(donations, requests) {
    // Work with copies so the original data is not modified.
    const availableDonations = donations
        .filter((donation) => donation.status === "Available")
        .map((donation) => ({
            ...donation,
            remaining: Number(donation.quantity),
        }));

    const activeRequests = requests
        .filter(
            (request) =>
            request.status === "Pending" ||
            request.status === "Partially Fulfilled"
        )
        .map((request) => ({
            ...request,
            remaining: Number(request.quantity) -
                Number(request.fulfilledQuantity || 0),
        }))
        .filter((request) => request.remaining > 0);

    // Urgent requests are handled first.
    activeRequests.sort(
        (a, b) =>
        (priorityScore[b.priority] || 0) -
        (priorityScore[a.priority] || 0)
    );

    const matches = [];

    for (const request of activeRequests) {
        for (const donation of availableDonations) {
            if (request.remaining <= 0) break;

            // Only match identical item categories.
            if (
                donation.item.toLowerCase() !==
                request.item.toLowerCase()
            ) {
                continue;
            }

            if (donation.remaining <= 0) continue;

            // Never allocate more than the available quantity.
            const allocated = Math.min(
                donation.remaining,
                request.remaining
            );

            matches.push({
                donationId: donation.id,
                requestId: request.id,
                item: request.item,
                shelter: request.shelter,
                collectionPoint: donation.location,
                quantity: allocated,
                priority: request.priority,
                reasons: [
                    "Same item category",
                    `${request.priority} priority request`,
                    "Available quantity verified",
                ],
            });

            donation.remaining -= allocated;
            request.remaining -= allocated;
        }
    }

    return {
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
        remainingStock: availableDonations.map((donation) => ({
            id: donation.id,
            item: donation.item,
            quantityAvailable: donation.remaining,
        })),
    };
}