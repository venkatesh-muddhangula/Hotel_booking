# Hotel Booking Platform — Entity Relationship Diagram

## Relationships Summary

| Entity A | Relationship | Entity B | Notes |
|----------|-------------|----------|-------|
| **User** | 1 → N | **Hotel** | A user can own many hotels (as `ownerId`); `ON DELETE SET NULL` |
| **User** | 1 → N | **Booking** | A user can make many bookings; `ON DELETE SET NULL` |
| **User** | 1 → N | **Review** | A user can write many reviews; `ON DELETE SET NULL` |
| **User** | 1 → N | **Wishlist** | A user can save many hotels to wishlist; `ON DELETE CASCADE` |
| **Hotel** | 1 → N | **Room** | A hotel has many rooms; `ON DELETE CASCADE` |
| **Hotel** | 1 → N | **Booking** | A hotel has many bookings; `ON DELETE CASCADE` |
| **Hotel** | 1 → N | **Review** | A hotel has many reviews; `ON DELETE CASCADE` |
| **Hotel** | 1 → N | **Wishlist** | A hotel appears in many wishlists; `ON DELETE CASCADE` |
| **Hotel** | 1 → N | **HotelImage** | A hotel has many images; `ON DELETE CASCADE` |
| **Room** | 1 → N | **Booking** | A room appears in many bookings; `ON DELETE SET NULL` |

## ER Diagram (Mermaid)

```mermaid
erDiagram
    User ||--o{ Hotel : owns
    User ||--o{ Booking : makes
    User ||--o{ Review : writes
    User ||--o{ Wishlist : saves
    Hotel ||--o{ Room : contains
    Hotel ||--o{ Booking : receives
    Hotel ||--o{ Review : has
    Hotel ||--o{ Wishlist : appears_in
    Hotel ||--o{ HotelImage : has_images
    Room ||--o{ Booking : assigned_to

    User {
        int id PK
        string firstName "NOT NULL"
        string lastName "NOT NULL"
        string email "UNIQUE, NOT NULL"
        string passwordHash "NOT NULL"
        string phone
        enum role "guest | admin"
        boolean isActive "default true"
        date createdAt
        date updatedAt
    }

    Hotel {
        int id PK
        string name "NOT NULL"
        text description
        string city "NOT NULL"
        string country
        string address
        int starRating "1-5"
        decimal pricePerNight "NOT NULL"
        json amenities
        boolean isActive "default true"
        int ownerId FK "references User, SET NULL"
        date createdAt
        date updatedAt
    }

    Room {
        int id PK
        int hotelId FK "NOT NULL, references Hotel, CASCADE"
        string roomType "NOT NULL"
        int capacity "default 1"
        decimal pricePerNight "NOT NULL"
        int quantity "default 1"
        boolean isAvailable "default true"
        date createdAt
        date updatedAt
    }

    Booking {
        int id PK
        int hotelId FK "NOT NULL, references Hotel, CASCADE"
        int userId FK "references User, SET NULL"
        int roomId FK "references Room, SET NULL"
        date checkIn "NOT NULL"
        date checkOut "NOT NULL"
        int guests "default 1"
        decimal totalPrice "NOT NULL"
        enum status "pending | confirmed | cancelled | completed"
        string guestName "NOT NULL"
        string guestEmail
        date createdAt
        date updatedAt
    }

    Review {
        int id PK
        int hotelId FK "NOT NULL, references Hotel, CASCADE"
        int userId FK "references User, SET NULL"
        int rating "1-5, NOT NULL"
        text comment
        date createdAt
        date updatedAt
    }

    Wishlist {
        int id PK
        int userId FK "NOT NULL, references User, CASCADE"
        int hotelId FK "NOT NULL, references Hotel, CASCADE"
        date createdAt
        date updatedAt
        "UNIQUE(userId, hotelId)"
    }

    HotelImage {
        int id PK
        int hotelId FK "NOT NULL, references Hotel, CASCADE"
        string imageUrl "NOT NULL"
        boolean isPrimary "default false"
        string caption
        int sortOrder "default 0"
        date createdAt
        date updatedAt
    }
```

## Notable Constraints

- **Wishlist**: The composite unique index `(userId, hotelId)` prevents duplicate saves.
- **Reviews**: `rating` is constrained to 1–5 via Sequelize validation (not enforced at the database level in SQLite — add a CHECK constraint if desired).
- **Hotels**: `starRating` is validated 1–5 in the model layer.
- **Soft deletes**: All tables use hard deletes (no `deletedAt`). Add paranoid mode if needed in a later phase.
- **Timestamps**: All models enable `timestamps: true` (Sequelize defaults `createdAt`/`updatedAt`).
