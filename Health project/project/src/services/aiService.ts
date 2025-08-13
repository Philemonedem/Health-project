interface AIResponse {
  message: string;
  suggestions?: string[];
  urgency?: 'low' | 'medium' | 'high';
  recommendedActions?: string[];
}

interface SymptomAnalysis {
  symptoms: string[];
  possibleConditions: string[];
  urgencyLevel: 'low' | 'medium' | 'high';
  recommendations: string[];
}

class AIHealthAssistant {
  private medicalKeywords = {
    symptoms: [
      'pain', 'ache', 'hurt', 'sore', 'fever', 'headache', 'nausea', 'dizzy', 'tired',
      'cough', 'cold', 'flu', 'chest pain', 'shortness of breath', 'difficulty breathing',
      'stomach ache', 'back pain', 'joint pain', 'muscle pain', 'rash', 'swelling',
      'bleeding', 'vomiting', 'diarrhea', 'constipation', 'insomnia', 'anxiety',
      'depression', 'stress', 'fatigue', 'weakness', 'numbness', 'tingling'
    ],
    urgentSymptoms: [
      'chest pain', 'difficulty breathing', 'shortness of breath', 'severe pain',
      'bleeding', 'unconscious', 'seizure', 'stroke', 'heart attack', 'severe headache',
      'high fever', 'severe allergic reaction', 'poisoning', 'severe injury'
    ],
    bodyParts: [
      'head', 'neck', 'chest', 'back', 'stomach', 'abdomen', 'arm', 'leg', 'hand',
      'foot', 'eye', 'ear', 'throat', 'heart', 'lung', 'kidney', 'liver'
    ]
  };

  private responses = {
    greeting: [
      "Hello! I'm your AI health assistant. How can I help you today?",
      "Hi there! I'm here to help with your health questions. What's on your mind?",
      "Welcome! I'm your virtual health companion. How are you feeling today?"
    ],
    symptomInquiry: [
      "I understand you're experiencing some symptoms. Can you tell me more about what you're feeling?",
      "Let me help you understand your symptoms better. Can you describe them in more detail?",
      "I'm here to help analyze your symptoms. Please provide more specific details."
    ],
    generalHealth: [
      "That's a great health question! Let me provide you with some helpful information.",
      "I'm glad you're taking an active interest in your health. Here's what I can tell you:",
      "Health awareness is important! Let me share some insights with you."
    ],
    urgentCare: [
      "Based on what you've described, this could require immediate medical attention.",
      "These symptoms may indicate a serious condition that needs prompt medical care.",
      "I recommend seeking immediate medical attention for these symptoms."
    ],
    followUp: [
      "Is there anything else about your symptoms you'd like to discuss?",
      "Do you have any other health concerns I can help with?",
      "Would you like me to provide more information about any specific aspect?"
    ]
  };

  analyzeMessage(message: string): AIResponse {
    const lowerMessage = message.toLowerCase();
    
    // Check for greetings
    if (this.isGreeting(lowerMessage)) {
      return {
        message: this.getRandomResponse('greeting'),
        suggestions: [
          "Tell me about your symptoms",
          "I have a health question",
          "Book an appointment",
          "Emergency consultation"
        ]
      };
    }

    // Check for urgent symptoms
    const urgentSymptoms = this.findUrgentSymptoms(lowerMessage);
    if (urgentSymptoms.length > 0) {
      return {
        message: `${this.getRandomResponse('urgentCare')} I've identified these concerning symptoms: ${urgentSymptoms.join(', ')}. Please contact emergency services or visit the nearest emergency room immediately.`,
        urgency: 'high',
        recommendedActions: [
          "Call emergency services (911)",
          "Visit nearest emergency room",
          "Contact your primary care physician immediately"
        ]
      };
    }

    // Analyze symptoms
    const symptoms = this.findSymptoms(lowerMessage);
    if (symptoms.length > 0) {
      const analysis = this.analyzeSymptoms(symptoms, lowerMessage);
      return {
        message: this.generateSymptomResponse(analysis),
        urgency: analysis.urgencyLevel,
        suggestions: [
          "Tell me more about the pain",
          "When did this start?",
          "Any other symptoms?",
          "Book appointment with doctor"
        ],
        recommendedActions: analysis.recommendations
      };
    }

    // Check for health questions
    if (this.isHealthQuestion(lowerMessage)) {
      return {
        message: this.generateHealthAdvice(lowerMessage),
        suggestions: [
          "More health tips",
          "Preventive care advice",
          "Lifestyle recommendations",
          "Book consultation"
        ]
      };
    }

    // Default response
    return {
      message: "I'm here to help with your health concerns. Could you please provide more details about what you're experiencing or what health information you're looking for?",
      suggestions: [
        "Describe your symptoms",
        "Ask a health question",
        "Book an appointment",
        "Emergency help"
      ]
    };
  }

  private isGreeting(message: string): boolean {
    const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
    return greetings.some(greeting => message.includes(greeting));
  }

  private findSymptoms(message: string): string[] {
    return this.medicalKeywords.symptoms.filter(symptom => 
      message.includes(symptom)
    );
  }

  private findUrgentSymptoms(message: string): string[] {
    return this.medicalKeywords.urgentSymptoms.filter(symptom => 
      message.includes(symptom)
    );
  }

  private isHealthQuestion(message: string): boolean {
    const healthQuestions = [
      'how to', 'what is', 'why do', 'should i', 'is it normal',
      'prevention', 'treatment', 'cure', 'medicine', 'medication'
    ];
    return healthQuestions.some(question => message.includes(question));
  }

  private analyzeSymptoms(symptoms: string[], fullMessage: string): SymptomAnalysis {
    let urgencyLevel: 'low' | 'medium' | 'high' = 'low';
    const recommendations: string[] = [];
    const possibleConditions: string[] = [];

    // Determine urgency based on symptoms
    if (symptoms.some(s => ['chest pain', 'difficulty breathing', 'severe pain'].includes(s))) {
      urgencyLevel = 'high';
      recommendations.push("Seek immediate medical attention");
    } else if (symptoms.some(s => ['fever', 'persistent pain', 'severe headache'].includes(s))) {
      urgencyLevel = 'medium';
      recommendations.push("Schedule appointment within 24-48 hours");
    } else {
      urgencyLevel = 'low';
      recommendations.push("Monitor symptoms and schedule routine appointment");
    }

    // Add general recommendations
    recommendations.push("Stay hydrated", "Get adequate rest", "Monitor symptoms");

    // Suggest possible conditions (simplified for demo)
    if (symptoms.includes('headache') && symptoms.includes('fever')) {
      possibleConditions.push("Viral infection", "Flu-like illness");
    } else if (symptoms.includes('chest pain')) {
      possibleConditions.push("Requires immediate evaluation");
    } else if (symptoms.includes('stomach ache')) {
      possibleConditions.push("Digestive issue", "Food sensitivity");
    }

    return {
      symptoms,
      possibleConditions,
      urgencyLevel,
      recommendations
    };
  }

  private generateSymptomResponse(analysis: SymptomAnalysis): string {
    let response = `I understand you're experiencing ${analysis.symptoms.join(', ')}. `;
    
    if (analysis.urgencyLevel === 'high') {
      response += "This requires immediate medical attention. ";
    } else if (analysis.urgencyLevel === 'medium') {
      response += "I recommend scheduling an appointment with a healthcare provider soon. ";
    } else {
      response += "While these symptoms can be concerning, they may not require immediate emergency care. ";
    }

    if (analysis.possibleConditions.length > 0) {
      response += `This could be related to: ${analysis.possibleConditions.join(', ')}. `;
    }

    response += "However, only a qualified healthcare professional can provide an accurate diagnosis. ";
    
    return response;
  }

  private generateHealthAdvice(message: string): string {
    if (message.includes('diet') || message.includes('nutrition')) {
      return "A balanced diet rich in fruits, vegetables, whole grains, and lean proteins is essential for good health. Stay hydrated and limit processed foods. Would you like specific dietary recommendations?";
    } else if (message.includes('exercise') || message.includes('fitness')) {
      return "Regular physical activity is crucial for maintaining good health. Aim for at least 150 minutes of moderate exercise per week. Always consult with a healthcare provider before starting a new exercise program.";
    } else if (message.includes('sleep')) {
      return "Quality sleep is vital for health. Adults should aim for 7-9 hours per night. Maintain a consistent sleep schedule and create a relaxing bedtime routine.";
    } else if (message.includes('stress')) {
      return "Managing stress is important for both mental and physical health. Consider relaxation techniques, regular exercise, and talking to a mental health professional if needed.";
    }
    
    return "That's a great health question! For personalized medical advice, I recommend consulting with one of our qualified healthcare professionals who can provide guidance specific to your situation.";
  }

  private getRandomResponse(category: keyof typeof this.responses): string {
    const responses = this.responses[category];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  generateHealthTips(): string[] {
    return [
      "Drink at least 8 glasses of water daily",
      "Get 7-9 hours of quality sleep each night",
      "Exercise for at least 30 minutes, 5 days a week",
      "Eat 5 servings of fruits and vegetables daily",
      "Practice stress management techniques",
      "Schedule regular health check-ups",
      "Limit processed foods and added sugars",
      "Don't skip meals - eat regularly",
      "Take breaks from screen time",
      "Practice good hygiene habits"
    ];
  }

  getEmergencyGuidance(): string {
    return "If you're experiencing a medical emergency, please call 911 immediately or go to your nearest emergency room. For urgent but non-emergency situations, contact your healthcare provider or visit an urgent care center.";
  }
}

export const aiHealthAssistant = new AIHealthAssistant();