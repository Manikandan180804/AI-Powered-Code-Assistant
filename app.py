from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import difflib
from google import genai
from google.genai import types

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
# Configure CORS to allow requests from any origin (for production deployment)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    print("Warning: GEMINI_API_KEY not found in environment variables")
    client = None
else:
    client = genai.Client(api_key=GEMINI_API_KEY)

@app.route('/')
def home():
    return jsonify({
        'message': 'AI Code Updater API',
        'status': 'running',
        'ai_provider': 'Gemini',
        'endpoints': {
            '/api/update-code': 'POST - Update code with new features',
            '/api/generate-code': 'POST - Generate code from prompt'
        }
    })

@app.route('/api/generate-code', methods=['POST'])
def generate_code():
    try:
        # Get request data
        data = request.json
        prompt = data.get('prompt', '')
        language = data.get('language', 'Python').strip()
        
        # Validate inputs
        if not prompt:
            return jsonify({
                'success': False,
                'error': 'Prompt is required'
            }), 400
        
        # Check if API key is configured
        if not GEMINI_API_KEY:
            return jsonify({
                'success': False,
                'error': 'Gemini API key not configured. Please add GEMINI_API_KEY to .env file'
            }), 500
        
        # Create the prompt for Gemini
        ai_prompt = f"""You are an expert software developer. Generate clean, production-ready {language} code based on the following requirements:

{prompt}

Requirements:
1. Write clean, well-structured code following {language} best practices
2. Include comprehensive comments explaining the logic
3. Add error handling where appropriate
4. Follow modern coding standards and conventions
5. Make the code production-ready and maintainable
6. Only provide the code, no additional explanations outside code comments

Provide ONLY the code without any markdown formatting or explanations."""
        
        # Generate code using Gemini
        response = client.models.generate_content(
            model='models/gemini-2.5-flash',
            contents=ai_prompt
        )
        generated_code = response.text.strip()
        
        # Clean up the response (remove markdown code blocks if present)
        if '```' in generated_code:
            lines = generated_code.split('\n')
            cleaned_lines = []
            in_code_block = False
            
            for line in lines:
                if line.strip().startswith('```'):
                    in_code_block = not in_code_block
                    continue
                if not in_code_block or not line.strip().startswith('```'):
                    cleaned_lines.append(line)
            
            generated_code = '\n'.join(cleaned_lines).strip()
        
        # Return response
        return jsonify({
            'success': True,
            'generatedCode': generated_code,
            'message': 'Code generated successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/update-code', methods=['POST'])
def update_code():
    try:
        # Get request data
        data = request.json
        old_code = data.get('oldCode', '')
        features = data.get('features', '')
        
        # Validate inputs
        if not old_code or not features:
            return jsonify({
                'success': False,
                'error': 'Both old code and features are required'
            }), 400
        
        # Check if API key is configured
        if not GEMINI_API_KEY:
            return jsonify({
                'success': False,
                'error': 'Gemini API key not configured. Please add GEMINI_API_KEY to .env file'
            }), 500
        
        # Create the prompt for Gemini
        ai_prompt = f"""Update the following code to include the requested features:

Original Code:
```
{old_code}
```

Requested Features:
{features}

Please provide the updated code that incorporates these features. Follow these guidelines:
1. Maintain the existing code structure and style
2. Add comments explaining new additions
3. Ensure backward compatibility where possible
4. Follow best practices and coding standards
5. Only provide the updated code, no explanations outside the code

Provide ONLY the updated code without any markdown formatting or explanations."""
        
        # Generate updated code using Gemini
        response = client.models.generate_content(
            model='models/gemini-2.5-flash',
            contents=ai_prompt
        )
        updated_code = response.text.strip()
        
        # Clean up the response (remove markdown code blocks if present)
        if '```' in updated_code:
            lines = updated_code.split('\n')
            cleaned_lines = []
            in_code_block = False
            
            for line in lines:
                if line.strip().startswith('```'):
                    in_code_block = not in_code_block
                    continue
                if not in_code_block or not line.strip().startswith('```'):
                    cleaned_lines.append(line)
            
            updated_code = '\n'.join(cleaned_lines).strip()
        
        # Generate diff
        diff = generate_diff(old_code, updated_code)
        
        # Return response
        return jsonify({
            'success': True,
            'updatedCode': updated_code,
            'diff': diff,
            'message': 'Code updated successfully'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

def generate_diff(old_code, new_code):
    """Generate a unified diff between old and new code"""
    old_lines = old_code.splitlines(keepends=True)
    new_lines = new_code.splitlines(keepends=True)
    
    diff = difflib.unified_diff(
        old_lines,
        new_lines,
        fromfile='original',
        tofile='updated',
        lineterm=''
    )
    
    return ''.join(diff)

if __name__ == '__main__':
    print("=" * 50)
    print("AI Code Updater Server Starting...")
    print("=" * 50)
    print("AI Provider: Gemini")
    if GEMINI_API_KEY:
        print("[OK] Gemini API Key: Configured")
    else:
        print("[!] Gemini API Key: Not Found")
        print("    Please create a .env file with GEMINI_API_KEY")
    print("=" * 50)
    print("Server running at: http://localhost:5000")
    print("Press CTRL+C to stop")
    app.run(debug=True, port=5000)

