# User Form Submission App

A Next.js application for submitting user details through a form. The form data is saved to a JSON file and a success popup is displayed upon submission.

## Features

- **User Form**: Collects user details including name, email, phone, and address
- **Form Validation**: All fields are required with proper validation
- **Success Popup**: Displays a success modal after successful submission
- **JSON Storage**: Saves all submissions to `data/submissions.json`
- **Responsive Design**: Built with Tailwind CSS for a modern, responsive UI

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build

Build for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── submit/
│   │   │       └── route.ts       # API endpoint for form submission
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Home page
│   │   └── globals.css             # Global styles
│   └── components/
│       └── UserForm.tsx            # Form component with success popup
├── data/
│   └── submissions.json            # Stored form submissions (auto-generated)
└── ...configuration files
```

## How It Works

1. User fills out the form with their details
2. On submit, data is sent to the `/api/submit` endpoint
3. The API saves the data to `data/submissions.json`
4. A success popup is displayed to the user
5. The form is reset for the next submission

## Technologies Used

- **Next.js 16**: React framework for production
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library
