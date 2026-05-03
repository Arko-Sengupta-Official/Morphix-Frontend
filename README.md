# Textify - Frontend

React + Vite Frontend For Textify. Lets You Convert Between Files And Formats Through A Clean, Minimal Interface.

## How It Works

Pick A Conversion Type From The Grid, Upload A File Or Paste Some Text, Configure Any Options (Such As Target Language For Translation), And Hit Convert. The App Sends The Input To The Backend API And Displays The Result — Either As A Text Preview Or A Downloadable File.

## Setup

1. Install Dependencies:

```bash
npm install
```

2. Run The Dev Server:

```bash
npm run dev
```

App Starts At `http://localhost:5173`. All `/api/*` Requests Are Proxied To `http://localhost:8000`.

## Dependencies

| Package             | Version  |
| ------------------- | -------- |
| react               | ^18.3.1  |
| react-dom           | ^18.3.1  |
| lucide-react        | ^0.454.0 |
| vite                | ^5.4.1   |
| @vitejs/plugin-react| ^4.3.1   |

## Project Structure

```
frontend/
├── main.jsx                        — React Entry Point
├── index.css                       — Global Styles And CSS Variables
├── index.html                      — HTML Entry
├── vite.config.js                  — Vite Config With API Proxy To :8000
├── package.json                    — Dependencies
├── src/
│   ├── App.jsx                     — Root Component, State Management
│   ├── Api/
│   │   └── Convert.js              — FetchConversions, PerformConversion, DownloadResult
│   ├── Components/
│   │   ├── ConversionGrid.jsx      — Clickable Conversion Type Cards
│   │   ├── Header.jsx              — App Header And Tagline
│   │   ├── InputPanel.jsx          — Drag & Drop Uploader And Text Area
│   │   ├── OptionsPanel.jsx        — Dynamic Option Fields (Select, Etc.)
│   │   └── ResultPanel.jsx         — Text Preview And Binary Download
│   └── Styles/
│       ├── App.module.css          — Main Layout And Convert Button
│       ├── ConversionGrid.module.css — Card Grid Styles
│       ├── Header.module.css       — Header Styles
│       ├── InputPanel.module.css   — Upload Zone And Text Area Styles
│       ├── OptionsPanel.module.css — Options Field Styles
│       └── ResultPanel.module.css  — Result Preview And Download Styles
├── .env.example                    — Environment Variable Reference
└── .gitignore
```