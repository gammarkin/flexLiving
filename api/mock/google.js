export const googleReviewsMock = {
  search_metadata: {
    id: "a1b2c3d4e5f6g7h8i9j0",
    status: "Success",
    json_endpoint: "https://serpapi.com/searches/abcd1234efgh5678/a1b2c3d4e5f6g7h8i9j0.json",
    created_at: "2025-08-07 14:22:10 UTC",
    processed_at: "2025-08-07 14:22:10 UTC",
    google_maps_reviews_url: "https://www.google.com/maps/place/data=!4m7!3m6!1s0x89c259af12345678:0xbadbeef123456789!5m2!4m1!1i2!9m1!1b1?hl=en&gl=",
    raw_html_file: "https://serpapi.com/searches/abcd1234efgh5678/a1b2c3d4e5f6g7h8i9j0.html",
    prettify_html_file: "https://serpapi.com/searches/abcd1234efgh5678/a1b2c3d4e5f6g7h8i9j0.prettify",
    total_time_taken: 0.27
  },
  search_parameters: {
    engine: "google_maps_reviews",
    data_id: "0x89c259af12345678:0xbadbeef123456789",
    hl: "en"
  },
  place_info: {
    title: "Sunrise Bagels",
    address: "123 Main St, Brooklyn, NY 11201",
    rating: 4.6,
    reviews: 842,
    type: "Bagel shop"
  },
  topics: [
    { keyword: "bagels", mentions: 88, id: "t1" },
    { keyword: "cream cheese", mentions: 54, id: "t2" },
    { keyword: "friendly staff", mentions: 47, id: "t3" },
    { keyword: "coffee", mentions: 39, id: "t4" },
    { keyword: "breakfast", mentions: 36, id: "t5" },
    { keyword: "quick service", mentions: 29, id: "t6" },
    { keyword: "fresh", mentions: 27, id: "t7" },
    { keyword: "sandwiches", mentions: 22, id: "t8" },
    { keyword: "vegan options", mentions: 18, id: "t9" },
    { keyword: "pastries", mentions: 15, id: "t10" }
  ],
  reviews: [
    {
      link: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sReviewID1!2m1!1s0x0:0xbadbeef123456789!3m1!1s2@1:ReviewID1?hl=en-US",
      rating: 5,
      date: "1 week ago",
      iso_date: "2025-07-31T09:15:00Z",
      iso_date_of_last_edit: "2025-07-31T09:15:00Z",
      images: [
        "https://lh3.googleusercontent.com/sunrise-bagels/review1/photo1"
      ],
      source: "Google",
      review_id: "ReviewID1",
      user: {
        name: "Sam Lee",
        link: "https://www.google.com/maps/contrib/100000000000000000001?hl=en-US",
        contributor_id: "100000000000000000001",
        thumbnail: "https://lh3.googleusercontent.com/a/ACg8ocLeeThumbnail",
        local_guide: true,
        reviews: 12,
        photos: 8
      },
      snippet: "Absolutely love the everything bagel with scallion cream cheese! Staff is always friendly and the coffee is great. Quick service even during busy mornings.",
      extracted_snippet: {
        original: "Absolutely love the everything bagel with scallion cream cheese! Staff is always friendly and the coffee is great. Quick service even during busy mornings."
      },
      details: {
        service: 5,
        meal_type: "Breakfast",
        price_per_person: "$1–10",
        food: 5,
        atmosphere: 4,
        wait_time: "No wait"
      },
      response: {
        date: "6 days ago",
        iso_date: "2025-08-01T10:00:00Z",
        iso_date_of_last_edit: "2025-08-01T10:00:00Z",
        snippet: "Sam, thanks for the awesome review! We're glad you enjoyed your bagel and coffee. Hope to see you again soon!",
        extracted_snippet: {
          original: "Sam, thanks for the awesome review! We're glad you enjoyed your bagel and coffee. Hope to see you again soon!"
        }
      }
    },
    {
      link: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sReviewID2!2m1!1s0x0:0xbadbeef123456789!3m1!1s2@1:ReviewID2?hl=en-US",
      rating: 2,
      date: "3 weeks ago",
      iso_date: "2025-07-17T13:45:00Z",
      iso_date_of_last_edit: "2025-07-17T13:45:00Z",
      images: [
        "https://lh3.googleusercontent.com/sunrise-bagels/review2/photo1"
      ],
      source: "Google",
      review_id: "ReviewID2",
      user: {
        name: "Maria Gomez",
        link: "https://www.google.com/maps/contrib/100000000000000000002?hl=en-US",
        contributor_id: "100000000000000000002",
        thumbnail: "https://lh3.googleusercontent.com/a/ACg8ocMariaThumbnail",
        local_guide: true,
        reviews: 34,
        photos: 21
      },
      snippet: "Bagels are fresh but my vegan sandwich was bland and overpriced. Staff seemed rushed and forgot my coffee order.",
      extracted_snippet: {
        original: "Bagels are fresh but my vegan sandwich was bland and overpriced. Staff seemed rushed and forgot my coffee order."
      },
      details: {
        service: 2,
        meal_type: "Lunch",
        price_per_person: "$10–20",
        food: 2,
        atmosphere: 3,
        wait_time: "10-20 min"
      },
      response: {
        date: "2 weeks ago",
        iso_date: "2025-07-24T11:30:00Z",
        iso_date_of_last_edit: "2025-07-24T11:30:00Z",
        snippet: "Maria, sorry to hear about your experience. We appreciate your feedback and will work to improve our vegan options and service.",
        extracted_snippet: {
          original: "Maria, sorry to hear about your experience. We appreciate your feedback and will work to improve our vegan options and service."
        }
      }
    }
  ],
  serpapi_pagination: {
    next: "https://serpapi.com/search.json?data_id=0x89c259af12345678%3A0xbadbeef123456789&engine=google_maps_reviews&hl=en&next_page_token=CAESY0NBRVFDQnBFUTJwRlNVRlNTWEJEWjI5QlVEZGZURUZJVTJoZlgxOWZSV2hFTFhReFNtRjFaMU42Y0hwRWJITkxaMEZCUVVGQlIyZHVPVEpSUlVOYUxYZGxNM00wV1VGRFNVRQ%3D%3D",
    next_page_token: "CAESY0NBRVFDQnBFUTJwRlNVRlNTWEJEWjI5QlVEZGZURUZJVTJoZlgxOWZSV2hFTFhReFNtRjFaMU42Y0hwRWJITkxaMEZCUVVGQlIyZHVPVEpSUlVOYUxYZGxNM00wV1VGRFNVRQ=="
  }
};