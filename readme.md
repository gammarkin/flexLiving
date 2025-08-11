# Flex Living Reviews Dashboard Documentation

## Introduction

The Flex Living Reviews Dashboard is a tool for managers to assess property performance based on guest reviews. It integrates with the Hostaway Reviews API (sandboxed) and optionally explores Google Reviews integration.

---

## Tech Stack

- **Frontend:** React (with modern UI libraries and antd), Tailwind
- **Backend:** Node.js (Express)
- **API Integration:** Hostaway Reviews API (mocked data) because is a sandbox
- **Styling:** Tailwind

---

## Key Features & Design Decisions

### 1. Hostaway Integration

- **API Route:** `GET /api/reviews/hostaway`
- **Behavior:** Fetches and normalizes review data by listing, review type, channel, and date.
- **Mock Data:** Uses provided JSON to simulate realistic reviews due to sandbox API limitations.

### 2. Manager Dashboard

- **UI:** Clean, intuitive dashboard for managers.
- **Features:**
  - View per-property performance.
  - Filter/sort by rating, category, channel, or time.
  - Spot trends and recurring issues.
  - Select reviews for public display.
- **Design:** Product-manager mindset; prioritizes usability and actionable insights.

### 3. Review Display Page

- **Integration:** Replicates Flex Living property details layout.
- **Review Section:** Displays only manager-approved reviews.
- **Consistency:** Matches Flex Living website style.

## API Behaviors

- **GET /api/reviews/hostaway**

  - Returns normalized review data:

    - Grouped by property/listing
    - Includes review type, channel, date, rating, categories
    - Example response:

      ```json
      {
      	"status": "success",
      	"result": [
      		{
      			"id": 7453,
      			"type": "host-to-guest",
      			"status": "published",
      			"rating": null,
      			"publicReview": "...",
      			"reviewCategory": [
      				{"category": "cleanliness", "rating": 10},
      				{"category": "communication", "rating": 10}
      			],
      			"submittedAt": "2020-08-21 22:45:14",
      			"guestName": "Shane Finkelstein",
      			"listingName": "2B N1 A - 29 Shoreditch Heights"
      		}
      	]
      }
      ```

      - **GET /api/reviews/google**
        - Returns normalized Google review data:
          - Grouped by property/listing
          - Includes review text, rating, author, date
          - Example response:
            ```json
            {
            	"status": "success",
            	"result": [
            		{
            			"id": "g-12345",
            			"author": "Jane Doe",
            			"rating": 4.5,
            			"reviewText": "Great location and clean rooms.",
            			"submittedAt": "2023-07-15T10:30:00Z",
            			"listingName": "2B N1 A - 29 Shoreditch Heights"
            		}
            	]
            }
            ```

---

## Local Setup Instructions FRONT/BACKEND

1. **Clone the repository**
2. **Go to folder backend:** `cd flex-living`
3. **Install dependencies:** `npm install`
4. **Start backend:** `npm start`
5. **Go to folder frontend**: `cd ../api`
6. **Install dependencies:** `npm install`
7. **Start frontend:** `npm start`
8. **Access dashboard:** `http://localhost:3000`

---

## Google Reviews Findings

- **Exploration:** Attempted integration via serpApi API.
- **Result:** [Could find and implement via serpApi reviews of the internet. It fallbacks on a mock of google data]

---

## Notes

- backend .env vars:

  - HOSTAWAY_CLIENT_ID = ''
  - HOSTAWAY_CLIENT_SECRET = ''
  - SERP_API_KEY=''
  - GOOGLE_DATA_ID='0x487605fc57420c31:0xcde5a6a8ba27e71e' // is public

- API can work without any .env config for mocked reasons

---
