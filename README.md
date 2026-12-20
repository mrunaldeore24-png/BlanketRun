# BlanketRun – Intelligent Winter Relief Network

**Every blanket counts. Every delivery brings warmth.**

BlanketRun is a winter-relief coordination platform designed to connect donors, shelters, and volunteers. It helps organise winter-essential donations, track shelter requirements, coordinate deliveries, and match available resources with urgent needs.

## The Problem

During winter, vulnerable communities need essential supplies such as blankets, jackets, and sweaters. However, donations and shelter requirements are often difficult to coordinate. This can lead to unused resources, delayed deliveries, and unmet needs.

## Our Solution

BlanketRun provides a centralised platform where donations, shelter requests, volunteers, and deliveries can be managed together.

Its Smart Matching feature uses priority-based matching logic powered by an AWS Lambda function to help allocate available donations to shelter requirements.

## Key Features

- **Dashboard:** Overview of donations, shelter requests, volunteers, and deliveries.
- **Donation Management:** Track donated winter essentials and available quantities.
- **Shelter Management:** Create and monitor shelter requirements and their fulfilment.
- **Volunteer Management:** Organise volunteer information.
- **Delivery Tracking:** Monitor delivery progress through different statuses.
- **Smart Matching:** Match donations with shelter requests based on item type, available quantity, and urgency.
- **Allocation Approval:** Approve suggested matches and update donation and shelter quantities.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- Lucide React
- Recharts

**Backend and AWS**
- Python
- AWS Lambda
- AWS Serverless Application Model (AWS SAM)
- Docker
- API Gateway event integration

## AWS Implementation

BlanketRun uses an AWS SAM-defined Lambda function for donation-to-shelter matching.

The matching function:
1. Receives donation and shelter-request information.
2. Checks whether the requested item matches the donated item.
3. Checks whether quantities are available.
4. Calculates the allocatable quantity.
5. Returns a structured matching result.

The Lambda function is built and tested locally using AWS SAM CLI and Docker.

**Note:** The current implementation demonstrates local AWS Lambda execution. It is not yet deployed to AWS Cloud.

## Project Structure

```text
BlanketRun/
│
├── backend/
│   ├── functions/
│   │   └── matching/
│   │       └── app.py
│   ├── template.yaml
│   └── event.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── SmartMatching.jsx
│   │   │   ├── Donations.jsx
│   │   │   ├── Shelters.jsx
│   │   │   └── Deliveries.jsx
│   │   ├── App.jsx
│   │   └── ...
│   └── vite.config.js
│
└── README.md
```

## Run Locally

### Prerequisites

- Node.js and npm
- Python
- AWS SAM CLI
- Docker Desktop

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd BlanketRun
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Build the Lambda function

Open a terminal in the project root:

```powershell
sam build --template-file .\backend\template.yaml
```

### 4. Start the local Lambda API

```powershell
sam local start-api --template-file .\.aws-sam\build\template.yaml --port 3001
```

### 5. Start the frontend

Open another terminal:

```powershell
cd frontend
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## Current Implementation Notes

- The matching API runs locally through AWS SAM and Docker.
- Matching prioritisation and allocation coordination are handled by the frontend.
- The Lambda function validates individual donation/request pairs and calculates matched quantities.
- Application data and approval updates currently use frontend state; persistent database storage is not yet implemented.
- The current matching system is rule-based and explainable, not an AI prediction model.

## Future Scope

- Deploy the Lambda function and API to AWS Cloud.
- Add persistent storage using Amazon DynamoDB.
- Add authentication and role-based access.
- Introduce location-aware donation and delivery coordination.
- Add notifications for urgent shelter requirements.
- Build analytics for donation distribution and fulfilment.

## Project Vision

BlanketRun aims to make winter relief more organised, transparent, and efficient by helping every available donation reach someone who needs it.

**Built for the AWS Builder Center Winter Hackathon 2026.**