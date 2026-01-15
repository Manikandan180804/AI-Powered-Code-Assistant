# 🚀 AI Code Updater

Transform your legacy code into modern masterpieces with AI-powered updates!

## ✨ Features

- **AI-Powered Code Updates**: Uses Google Gemini AI to intelligently update your code
- **Feature Integration**: Describe what you want, and AI adds it to your code
- **Visual Diff Viewer**: See exactly what changed with color-coded differences
- **Premium UI**: Beautiful glassmorphic design with dark mode
- **Smart File Detection**: Automatically detects file type when downloading
- **Copy & Download**: Easy export options for your updated code
- **Keyboard Shortcuts**: Speed up your workflow
  - `Ctrl/Cmd + Enter`: Update code
  - `Ctrl/Cmd + K`: Clear code

## 🎯 Use Cases

- Add error handling to existing code
- Implement new features in legacy codebases
- Convert synchronous code to async/await
- Add TypeScript types to JavaScript
- Add comments and documentation
- Refactor and modernize code structure
- Implement security improvements
- Add logging and monitoring

## 🛠️ Installation

### Prerequisites

- Python 3.8 or higher
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Setup Steps

1. **Clone or navigate to the project directory**

```bash
cd AI_Code_Updateder
```

2. **Install Python dependencies**

```bash
pip install -r requirements.txt
```

3. **Configure your API key**

Create a `.env` file in the project root:

```bash
echo GEMINI_API_KEY=your_api_key_here > .env
```

Or copy the example file and edit it:

```bash
copy .env.example .env
```

Then edit `.env` and add your actual Gemini API key.

## 🚀 Usage

### 1. Start the Backend Server

```bash
python app.py
```

You should see:
```
🚀 AI Code Updater Server Starting...
==================================================
✅ Gemini API Key: Configured
==================================================
Server running at: http://localhost:5000
```

### 2. Open the Frontend

Simply open `index.html` in your web browser:

- Double-click the file, or
- Right-click → Open with → Your browser
- Or use: `start index.html` (Windows) / `open index.html` (Mac)

### 3. Use the Application

1. **Enter your old code** in the left panel
2. **Describe the features** you want to add (e.g., "Add error handling and comments")
3. Click **"Update Code with AI"**
4. **Review the updated code** in the right panel
5. **Copy or download** your modernized code!

## 📸 Example

**Input Code:**
```javascript
function add(a, b) {
    return a + b;
}
```

**Features Request:**
```
Add input validation, error handling, and JSDoc comments
```

**Output Code:**
```javascript
/**
 * Adds two numbers together
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 * @throws {TypeError} If inputs are not numbers
 */
function add(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError('Both arguments must be numbers');
    }
    return a + b;
}
```

## 🎨 Features Highlight

### AI-Powered Analysis
- Context-aware code understanding
- Maintains your coding style
- Follows best practices
- Ensures backward compatibility

### Beautiful UI
- Glassmorphic design with premium aesthetics
- Smooth animations and transitions
- Responsive layout for all screen sizes
- Dark mode optimized

### Developer-Friendly
- Syntax highlighting support
- Character count tracking
- Diff visualization
- Smart file type detection

## 🔧 API Endpoints

### `POST /api/update-code`

**Request:**
```json
{
  "oldCode": "function add(a, b) { return a + b; }",
  "features": "Add error handling and comments"
}
```

**Response:**
```json
{
  "success": true,
  "updatedCode": "/* Updated code here */",
  "diff": "/* Unified diff */",
  "message": "Code updated successfully"
}
```

## 🐛 Troubleshooting

### Server won't start
- Make sure Python 3.8+ is installed: `python --version`
- Install dependencies: `pip install -r requirements.txt`
- Check if port 5000 is available

### API Key errors
- Verify your API key in `.env` file
- Get a new key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- Ensure no extra spaces in the `.env` file

### Frontend can't connect
- Ensure the Flask server is running
- Check console for CORS errors
- Verify API_URL in `script.js` is `http://localhost:5000`

## 📝 Project Structure

```
AI_Code_Updateder/
├── app.py                 # Flask backend server
├── requirements.txt       # Python dependencies
├── .env                  # API key configuration (not in git)
├── .env.example          # Environment template
├── .gitignore           # Git ignore rules
├── index.html           # Frontend interface
├── style.css            # Styles and design system
├── script.js            # Frontend logic
└── README.md            # This file
```

## 🚀 Technology Stack

- **Backend**: Flask (Python)
- **AI**: Google Gemini API
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Design**: Glassmorphism, Custom CSS Properties
- **Font**: Inter (Google Fonts)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

- Powered by [Google Gemini AI](https://deepmind.google/technologies/gemini/)
- Font: [Inter](https://fonts.google.com/specimen/Inter)
- Built with ❤️ for developers

---

**Happy Coding! 🎉**
