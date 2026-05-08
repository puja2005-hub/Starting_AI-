# AI Agent Using Python with Free API Key
Introduction

Artificial Intelligence (AI) Agents are software programs that can understand user input, process information intelligently, and generate meaningful responses. AI agents are widely used in:

Chatbots
Virtual assistants
Research systems
Automation tools
Customer support systems
Coding assistants

This documentation explains how to build a simple AI Agent using Python and a free API key from Google Gemini.

# Objective

The main objective of this project is:

To build a basic AI chatbot agent using Python
To learn API integration
To understand environment variables and secure API storage
To create an interactive command-line AI assistant
Technologies Used
Technology	Purpose
Python	Programming language
Gemini API	AI model access
python-dotenv	Load environment variables
google-generativeai	Connect Python with Gemini AI
Software Requirements

# Before starting the project, install the following software:

1. Python

# Download and install Python from:

https://www.python.org/downloads/

Important

# During installation, enable:

Add Python to PATH
Project Setup
Step 1: Create Project Folder

# Create a new folder:

ai_agent

Open the folder using:

VS Code
PyCharm
Command Prompt
PowerShell
Step 2: Install Required Libraries

# Open terminal inside the project folder and run:

pip install google-generativeai python-dotenv
Explanation
Library	Purpose
google-generativeai	Access Gemini AI models
python-dotenv	Load API key securely from .env file
Getting Free API Key
1. Step 1
 Visit:

https://aistudio.google.com/apikey

2. Step 2

Login using your Google account.

3. Step 3

Click:

Create API Key
4. Step 4

Copy the generated API key.

Environment Variable Setup

Create a file named:

.env

Add the following:

GEMINI_API_KEY=your_api_key_here

Example:

GEMINI_API_KEY=AIzaSyxxxxxxxxxxxxx
Main Python Program

Create a Python file:

agent.py

Add the following code:

import os
from dotenv import load_dotenv
import google.generativeai as genai


# Load environment variables
load_dotenv()


# Get API key
api_key = os.getenv("GEMINI_API_KEY")


# Configure Gemini
genai.configure(api_key=api_key)


# Load model
model = genai.GenerativeModel("gemini-1.5-flash")


print("AI Agent Started!")
print("Type 'exit' to stop.\n")


# Chat loop
while True:
    user_input = input("You: ")


    if user_input.lower() == "exit":
        print("AI Agent Stopped.")
        break


    # Generate response
    response = model.generate_content(user_input)


    # Print AI response
    print("\nAgent:", response.text)
    print()
Code Explanation
1. Import Required Libraries
import os
from dotenv import load_dotenv
import google.generativeai as genai
Purpose
os is used to access environment variables.
load_dotenv() loads variables from .env file.
google.generativeai connects Python with Gemini AI.
2. Load Environment Variables
load_dotenv()
Purpose

Reads the .env file and loads the API key securely.

3. Read API Key
api_key = os.getenv("GEMINI_API_KEY")
Purpose

Fetches the Gemini API key from environment variables.

4. Configure Gemini
genai.configure(api_key=api_key)
Purpose

Authenticates the program with Gemini AI.

5. Load AI Model
model = genai.GenerativeModel("gemini-1.5-flash")
Purpose

Loads the Gemini AI model for text generation.

Why Gemini 1.5 Flash?
Fast response time
Free usage tier
Good performance for beginners
6. Start Chat Loop
while True:
Purpose

Runs the AI agent continuously until the user exits.

7. Take User Input
user_input = input("You: ")
Purpose

Accepts input from the user.

8. Exit Condition
if user_input.lower() == "exit":
Purpose

Stops the program when the user types exit.

9. Generate AI Response
response = model.generate_content(user_input)
Purpose

Sends the user's message to Gemini AI and gets a response.

10. Display Response
print(response.text)
Purpose

Displays the AI-generated response.

Running the Project

Run the following command:

python agent.py
Example Output
AI Agent Started!


You: What is Artificial Intelligence?


Agent: Artificial Intelligence is a branch of computer science...
Project Structure
ai_agent/
│
├── agent.py
├── .env
Advanced Version with Memory

The following version remembers previous conversations.

import os
from dotenv import load_dotenv
import google.generativeai as genai


load_dotenv()


# Configure API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))


# Load model
model = genai.GenerativeModel("gemini-1.5-flash")


# Start chat session
chat = model.start_chat()


print("AI Chat Agent Started!")


while True:
    msg = input("You: ")


    if msg.lower() == "exit":
        break


    response = chat.send_message(msg)


    print("Agent:", response.text)
Difference Between Basic and Memory Agent
Basic Agent	Memory Agent
No conversation memory	Remembers conversation
Independent responses	Context-aware responses
Simpler	More intelligent
Advantages of AI Agents
Automates repetitive tasks
Saves time
Available 24/7
Provides intelligent responses
Can integrate with APIs and databases
Easy to scale
Limitations
Depends on internet connection
API usage limits may exist
Can generate incorrect information
Requires proper API management
Future Improvements

The AI agent can be extended with:

1. Voice Assistant

Libraries:

pip install speechrecognition pyttsx3
2. GUI Interface

Using:

tkinter
PyQt
Streamlit
3. Web Search Integration

Using:

pip install duckduckgo-search
4. PDF Reader AI

Using:

pip install pypdf
5. AI Memory Database

Using:

ChromaDB
FAISS
Pinecone
Applications of AI Agents

AI agents are used in:

Customer support chatbots
Virtual assistants
Healthcare systems
Education platforms
Financial analysis
Smart home automation
Coding assistants
Conclusion

This project demonstrates how to build a simple AI Agent using Python and the Gemini API. The project helps beginners understand:

API integration
AI model communication
Environment variables
Interactive Python programming

The agent can be further enhanced into advanced AI systems with memory, voice support, web search, and automation capabilities.

# References
Python Documentation

https://docs.python.org/3/

Gemini API Documentation

https://ai.google.dev/docs

Google AI Studio

https://aistudio.google.com/

Python Dotenv Documentation

https://pypi.org/project/python-dotenv/

I created a complete documentation for building an AI Agent in Python using a free Gemini API key. It includes:

Introduction to AI Agents
Project setup
Installation steps
API key generation
Full source code
Detailed code explanation
Advanced memory chatbot
Advantages & limitations
Future improvements
Applications
Conclusion and references