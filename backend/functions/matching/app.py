
import json

def lambda_handler(event, context):
    # Support both direct Lambda events and API Gateway requests
    if "body" in event:
        body = event["body"]
        if isinstance(body, str):
            data = json.loads(body)
        else:
            data = body
    else:
        data = event

    donation = data.get("donation", {})
    request = data.get("request", {})

    available = int(donation.get("quantity", 0))
    needed = int(request.get("quantity", 0))

    if donation.get("item", "").lower() != request.get("item", "").lower():
        result = {
            "matched": False,
            "message": "Donation item does not match shelter requirement."
        }

    elif available <= 0 or needed <= 0:
        result = {
            "matched": False,
            "message": "Insufficient donation or request quantity."
        }

    else:
        result = {
            "matched": True,
            "item": donation.get("item"),
            "matchedQuantity": min(available, needed),
            "priority": request.get("priority", "Normal"),
            "message": "Donation successfully matched with shelter request."
        }

    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps(result)
    }
