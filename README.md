# Xizo Ride-Sharing API

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd xizo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your MongoDB URI and JWT secret
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/user/register` - Register a user
- `POST /api/auth/user/login` - Login a user
- `POST /api/auth/captain/register` - Register a captain
- `POST /api/auth/captain/login` - Login a captain

### Rides
- `POST /api/rides/request` - Request a ride
- `GET /api/rides` - Get all rides
- `GET /api/rides/live` - Get live rides
- `PUT /api/rides/:id/accept` - Accept a ride (captain)
- `PUT /api/rides/:id/complete` - Complete a ride
- `PUT /api/rides/:id/cancel` - Cancel a ride

### Captains
- `GET /api/captains/online` - Get online captains
- `GET /api/captains/:id` - Get captain profile
- `PUT /api/captains/:id/location` - Update captain location
- `PUT /api/captains/:id/toggle-status` - Toggle online status

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `PUT /api/users/:id/wallet` - Add wallet balance

## Health Check
- `GET /api/health` - API health status
