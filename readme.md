# Mernchat – Secure, End-to-End Encrypted Real-Time Messaging

Mernchat is a real-time messaging platform built with Next.js 15, Socket.IO, and end-to-end encryption (E2EE) to ensure privacy-first communication. It supports private one-on-one messaging, group chats, voice notes, peer-to-peer calling, and OAuth authentication.

![Next.js-chat-app Screenshot](next-js-frontend/public/images/og/og-image.png)
![Next.js-chat-app Screenshot](next-js-frontend/public/images/dekstop-screenshots/group-chat-creation.png)  
![Next.js-chat-app Screenshot](next-js-frontend/public/images/dekstop-screenshots/recent-calls.png)
![Next.js-chat-app Screenshot](next-js-frontend/public/images/dekstop-screenshots/poll-creation.png)  
![Next.js-chat-app Screenshot](next-js-frontend/public/images/dekstop-screenshots/sending-gif.png)  
![Next.js-chat-app Screenshot](next-js-frontend/public/images/dekstop-screenshots/uploading-attachments.png)

---

## Features

### Chat and Messaging
- **Real-time Messaging** – Instant message delivery using Socket.IO.
- **Voice Notes** – Record and send voice messages in private chats (end-to-end encrypted).
- **Typing Indicators** – Real-time typing indicators supporting multiple simultaneous users in group chats.
- **Message Editing** – Edit sent messages with an updated status indicator.
- **Message Reactions** – Emoji reactions with double-tap like interaction.
- **Message Deletion** – Delete sent messages from chat history.
- **Message Replies** – Threaded replies to specific messages within a conversation.

### Audio and Video Calling
- **Peer-to-Peer Calls** – Low-latency voice and video calling powered by WebRTC.
- **Call History** – Persistent call logs and status tracking.

### Notifications and Presence
- **Push Notifications** – Background push alerts powered by Firebase Admin SDK and cloud messaging.
- **User Presence** – Real-time online and offline status tracking.

### Social Features
- **Friends System** – Send, accept, and manage friend requests.
- **Group Chats** – Multi-user group conversations with admin controls and member management.
- **Polling** – Create interactive polls supporting single or multiple voting options.

### Media and File Sharing
- **GIF Support** – Integrated animated GIF search powered by Tenor.
- **File Sharing** – Secure document and attachment uploads via Cloudinary.

### Privacy and Security
- **End-to-End Encryption (E2EE)** – Cryptographic protection for private one-on-one text and voice communications.
- **Private Key Recovery** – MFA-protected email verification for encryption key retrieval.

### Authentication and Progressive Web App
- **OAuth Integration** – Single sign-on using Google and GitHub via Passport.js.
- **PWA Support** – Installable Progressive Web App with native-like mobile and desktop capabilities.

---

## Privacy and Encryption Architecture

Mernchat is designed around data privacy, ensuring that private conversations remain unreadable to unauthorized parties and server administrators.

### End-to-End Encryption (E2EE)
Private one-on-one text messages and voice notes are end-to-end encrypted using AES-256-GCM combined with ECDH key exchange. Under this security model:
- Messages and voice notes are encrypted locally on the sender's device before transmission.
- Decryption occurs exclusively on the intended recipient's device using their derived shared secret.
- Database records store only encrypted ciphertexts, rendering plain text inaccessible directly from the server or storage layer.

Database storage structure for encrypted text messages:
![](next-js-frontend/public/images/privacy/e2ee-messages-in-database.png)

Cloud storage organization for encrypted voice notes:
![](next-js-frontend/public/images/privacy/encrypted-audio-cloudinary-folder.png)
![](next-js-frontend/public/images/privacy/encrypted-voice-note-data.png)

### Non-E2EE Components
While standard network encryption (HTTPS/WSS) and access controls apply to all platform features, client-side end-to-end encryption is specifically implemented for private text and voice notes. The following features utilize standard server-managed transmission:
- Group chats
- WebRTC signaling for audio and video calls
- General media attachments (images, videos, documents, and GIFs)

---

## Tech Stack

### Frontend
- **Next.js 15 and React 19** – App router, server components, and responsive UI.
- **Redux Toolkit and React-Redux** – Client-side global state and cache management.
- **React Hook Form and Zod** – Schema-validated form handling.
- **Socket.IO Client** – Real-time bidirectional WebSocket event handling.
- **Tailwind CSS** – Utility-first CSS styling and responsive layouts.
- **Framer Motion and Lottie-React** – Component transitions and vector animations.
- **Firebase SDK** – Client-side background push notifications.
- **Jose and Bcryptjs** – Client-side cryptographic operations and token management.

### Backend
- **Node.js and Express** – RESTful API server and authentication endpoints.
- **Socket.IO** – WebSocket server for messaging and presence signaling.
- **Prisma ORM** – Type-safe database queries and schema migrations.
- **JSON Web Tokens and Cookie-Parser** – Stateless authentication with secure HTTP-only cookies.
- **Passport.js** – Google and GitHub OAuth authentication strategies.
- **Cloudinary and Multer** – Cloud asset storage and multipart form handling.
- **Firebase Admin SDK** – Server-triggered push notification delivery.
- **Nodemailer** – Transactional email delivery for verification and key recovery.

---

## Getting Started

Note: Ensure you have Node.js version 18.17 or later installed before proceeding.

### 1. Clone the Repository
```bash
git clone https://github.com/sinharea/MernChat
cd MernChat
```

### 2. Set Up Environment Variables

#### Backend Configuration
1. Navigate to the `backend` directory.
2. Rename `.env.development.example` to `.env.development` and `.env.production.example` to `.env.production`.
3. Fill in your required database, JWT, Cloudinary, and OAuth credentials.
4. Create a `firebase-admin-cred.json` file inside `backend/src/` containing your Firebase service account credentials for push notification support.

Example `backend/src/firebase-admin-cred.json` structure:
```json
{
    "type": "service_account",
    "project_id": "your-project-id",
    "private_key_id": "your-private-key-id",
    "private_key": "-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n",
    "client_email": "your-client-email",
    "client_id": "your-client-id",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "your-client-x509-cert-url",
    "universe_domain": "googleapis.com"
}
```

#### Frontend Configuration
1. Navigate to the `next-js-frontend` directory.
2. Rename `.env.development.example` to `.env.development` and `.env.production.example` to `.env.production`.
3. Configure the required API endpoints and Firebase public configuration variables.

Note: Ensure that private server secrets are never prefixed with `NEXT_PUBLIC_`.

---

### 3. Install Dependencies and Run the Application

#### Start the Backend Server
```bash
cd backend
npm install
npm run dev
```
The backend API server will start at `http://localhost:8000`.

#### Start the Frontend Application
```bash
cd next-js-frontend
npm install
npm run dev
```
Open `http://localhost:3000` in your web browser to access the application.

---

### 4. Database Setup and Migrations

The following database management commands are available in `package.json` under `next-js-frontend`:

```json
{
  "db:push:dev": "dotenv -e .env.development -- npx prisma db push",
  "db:push:prod": "dotenv -e .env.production -- npx prisma db push",
  "migrate:dev": "dotenv -e .env.development -- npx prisma migrate deploy",
  "migrate:prod": "dotenv -e .env.production -- npx prisma migrate deploy"
}
```

#### Sync Database Schema
To synchronize your database schema without generating migration history:
- Development environment:
  <br/>
  ```bash
  npm run db:push:dev
  ```
- Production environment:
  <br/>
  ```bash
  npm run db:push:prod
  ```

#### Apply Versioned Migrations
To apply existing migration files to a database:
- Development environment:
  <br/>
  ```bash
  npm run migrate:dev
  ```
- Production environment:
  <br/>
  ```bash
  npm run migrate:prod
  ```

---

## Contribution Guide

1. Fork the repository on GitHub.
2. Create a feature branch:
   <br/>
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes with descriptive messages:
   <br/>
   ```bash
   git commit -m "Add feature description"
   ```
4. Push your branch to the remote repository:
   <br/>
   ```bash
   git push origin feature/your-feature-name
   ```
5. Submit a pull request for review.

---

## Contact

For questions, feedback, or collaboration:
- GitHub: [sinharea](https://github.com/sinharea)
- Email: [rea.sinha23b@iiitg.ac.in](mailto:rea.sinha23b@iiitg.ac.in)

---

![GitHub Repo stars](https://img.shields.io/github/stars/sinharea/MernChat?style=social)  
![GitHub forks](https://img.shields.io/github/forks/sinharea/MernChat?style=social)  
![GitHub issues](https://img.shields.io/github/issues/sinharea/MernChat)  
![GitHub license](https://img.shields.io/github/license/sinharea/MernChat)  
