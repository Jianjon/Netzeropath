#!/bin/bash

# Read API key from .env.local
API_KEY=$(grep "GOOGLE_API_KEY" .env.local | cut -d '=' -f2)

if [ -z "$API_KEY" ]; then
    echo "Error: GOOGLE_API_KEY not found in .env.local"
    exit 1
fi

echo "Setting Gemini API Key in Firebase Functions config..."
firebase functions:config:set gemini.api_key="$API_KEY"

echo "API Key configured successfully!"
