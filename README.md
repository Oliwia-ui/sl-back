# Spotify-Lingo – Backend 🎵📚

Spotify-Lingo is a small language learning mini-game inspired by Spotify.

The idea of the app is that users can search for songs, listen to short previews, and practice language skills by guessing missing words from song lyrics.

This repository contains the **backend part of the project**, built with **Node.js and Express**.

The backend is responsible for communicating with the **Jamendo music API** and sending song data to the frontend.

---

# How the Project Is Structured

The project consists of two main parts.

The **frontend** is a React application where the user interacts with the interface.

The **backend** (this repository) is a Node.js server that communicates with the Jamendo API and sends music data to the frontend.

The backend runs locally on:

http://localhost:3001

The frontend sends requests to this server to retrieve songs.

---

# Project Folder Structure

This repository contains the backend server.

Important files in the project:

• `index.js` – the main server file that runs the Express server  
• `package.json` – contains project dependencies and scripts  
• `.env.example` – example environment variables file  
• `.gitignore` – files that should not be uploaded to GitHub  
• `README.md` – project documentation  

---

# Requirements

Before running the backend you need to install **Node.js**.

Node.js includes **npm**, which is used to install the project dependencies.

Download Node.js from:

https://nodejs.org

After installation you can verify it works by running:

node -v

npm -v

If both commands return a version number, Node.js is installed correctly.

---

# Jamendo API Key

The backend uses the **Jamendo API** to retrieve song data.

To use the API you need a **Jamendo Developer Client ID**.

You can create one here:

https://developer.jamendo.com

Create an application and you will receive a **Client ID**.

This Client ID will be added to the `.env` file.

IMPORTANT:  
API keys should **never be uploaded to GitHub**.

---

# Cloning the Repository

First clone the repository from GitHub.

Open a terminal and run:

git clone https://github.com/Oliwia-ui/spotify-lingo-backend.git

Then go into the project folder:

cd spotify-lingo-backend

---

# Installing Dependencies

Before starting the backend you need to install the required packages.

Run:

npm install

This installs all dependencies listed in the `package.json` file.

---

# Creating the .env File

Inside the project folder create a file called:

.env

Add the following content inside the file:

JAMENDO_CLIENT_ID=YOUR_CLIENT_ID_HERE  
PORT=3001

Replace `YOUR_CLIENT_ID_HERE` with your Jamendo Client ID.

---

# Running the Backend Server

To start the backend server run:

npm start

After starting the server you should see something like:

Server running on http://localhost:3001

This means the backend server is running correctly.

---

# Testing the Backend

You can test if the backend is running by opening the following link in your browser:

http://localhost:3001

If the server responds, it means the backend is working.

---

# How the Backend Works

The backend works as a middle layer between the frontend and the Jamendo API.

The process works like this:

1. The user searches for a song in the frontend  
2. The frontend sends a request to the backend  
3. The backend sends a request to the Jamendo API  
4. Jamendo returns song information  
5. The backend sends the data back to the frontend  

The frontend then displays the songs and allows the user to play preview audio.

---

# Git Workflow

For collaboration the project uses a simple Git workflow.

There are three main branches.

main – stable production version  
staging – testing branch  
develop – development branch  

Developers should create a **feature branch** before starting work.

Example:

git checkout develop  
git pull  
git checkout -b feature/api-search

After finishing work commit the changes:

git add .  
git commit -m "Add Jamendo search endpoint"

Then push the branch:

git push -u origin feature/api-search

A Pull Request should then be opened from the feature branch to **develop**.

After testing the changes are merged into:

develop → staging  
staging → main

---

# Technologies Used

This backend uses:

Node.js  
Express  
Jamendo API  

---

# Author

Spotify-Lingo Team

Lead developer  
Oliwia Jasionek
# sl-front
