# Firebase Firestore Schema for AI Learning Module

## Collections Structure

### 1. learning_setups
**Path**: `/learning_setups/{setupId}`

**Document Structure**:
```typescript
{
  userId: string;              // Firebase Auth UID
  companyId?: string;          // Optional company reference
  
  // Background Information
  industry: string;
  companySize: 'small' | 'medium' | 'large';
  role: string;
  
  // Knowledge Level (nested object)
  knowledgeLevel: {
    esg: 'beginner' | 'intermediate' | 'advanced';
    carbon: 'beginner' | 'intermediate' | 'advanced';
    reporting: 'beginner' | 'intermediate' | 'advanced';
  };
  
  // Learning Preferences (nested object)
  learningPreferences: {
    focusAreas: string[];
    learningGoals: string[];
    timeCommitment: '15min' | '30min' | '60min';
  };
  
  // Company Context (nested object)
  companyContext: {
    hasESGReport: boolean;
    hasCarbonInventory: boolean;
    hasNetZeroTarget: boolean;
    mainChallenges: string[];
  };
  
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

**Indexes**:
- `userId` (for querying user's setups)
- `createdAt` (for sorting)

**Security Rules**:
```javascript
match /learning_setups/{setupId} {
  allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
  allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
}
```

---

### 2. learning_curriculums
**Path**: `/learning_curriculums/{curriculumId}`

**Document Structure**:
```typescript
{
  setupId: string;             // Reference to learning_setups
  userId: string;              // Firebase Auth UID (for security)
  
  title: string;
  description: string;
  totalUnits: number;
  estimatedHours: number;
  
  // Full curriculum structure (nested object)
  curriculum: {
    modules: [
      {
        moduleId: string;
        moduleName: string;
        description?: string;
        units: [
          {
            unitId: string;
            title: string;
            learningObjectives: string[];
            difficulty: 'beginner' | 'intermediate' | 'advanced';
            estimatedMinutes: number;
            prerequisites: string[];
            tags: string[];
          }
        ]
      }
    ]
  };
  
  createdAt: Timestamp;
}
```

**Indexes**:
- `setupId` (for querying by setup)
- `userId` (for security)

**Security Rules**:
```javascript
match /learning_curriculums/{curriculumId} {
  allow read: if request.auth != null && request.auth.uid == resource.data.userId;
  allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
}
```

---

### 3. learning_progress
**Path**: `/learning_progress/{progressId}`

**Document Structure**:
```typescript
{
  userId: string;              // Firebase Auth UID
  curriculumId: string;        // Reference to learning_curriculums
  
  completedUnits: string[];    // Array of completed unit IDs
  currentUnitId: string | null;
  tags: string[];              // Learning insights/tags
  
  totalTimeMinutes: number;
  correctRate: number;         // 0-1 decimal
  
  updatedAt: Timestamp;
}
```

**Composite Index**:
- `userId` + `curriculumId` (for unique constraint)

**Security Rules**:
```javascript
match /learning_progress/{progressId} {
  allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
}
```

---

### 4. company_feedbacks
**Path**: `/company_feedbacks/{feedbackId}`

**Document Structure**:
```typescript
{
  userId: string;              // Firebase Auth UID
  companyId?: string;          // Optional company reference
  
  industry: string;
  feedbackType: 'pain_points' | 'current_practice' | 'company_status';
  fieldName: string;
  content: string;
  
  unitId: string;
  questionId: string;
  
  collectedAt: Timestamp;
}
```

**Indexes**:
- `userId` (for querying user's feedback)
- `feedbackType` (for analytics)
- `collectedAt` (for sorting)

**Security Rules**:
```javascript
match /company_feedbacks/{feedbackId} {
  allow read: if request.auth != null && request.auth.uid == resource.data.userId;
  allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
}
```

---

## Firestore Security Rules (Complete)

**File**: `firestore.rules`

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to check if user owns the document
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    // Learning Setups
    match /learning_setups/{setupId} {
      allow read: if isAuthenticated() && isOwner(resource.data.userId);
      allow create: if isAuthenticated() && isOwner(request.resource.data.userId);
      allow update: if isAuthenticated() && isOwner(resource.data.userId);
      allow delete: if isAuthenticated() && isOwner(resource.data.userId);
    }
    
    // Learning Curriculums
    match /learning_curriculums/{curriculumId} {
      allow read: if isAuthenticated() && isOwner(resource.data.userId);
      allow create: if isAuthenticated() && isOwner(request.resource.data.userId);
      allow update: if isAuthenticated() && isOwner(resource.data.userId);
      allow delete: if isAuthenticated() && isOwner(resource.data.userId);
    }
    
    // Learning Progress
    match /learning_progress/{progressId} {
      allow read: if isAuthenticated() && isOwner(resource.data.userId);
      allow create: if isAuthenticated() && isOwner(request.resource.data.userId);
      allow update: if isAuthenticated() && isOwner(resource.data.userId);
      allow delete: if isAuthenticated() && isOwner(resource.data.userId);
    }
    
    // Company Feedbacks
    match /company_feedbacks/{feedbackId} {
      allow read: if isAuthenticated() && isOwner(resource.data.userId);
      allow create: if isAuthenticated() && isOwner(request.resource.data.userId);
      // Feedbacks are immutable after creation
    }
  }
}
```

---

## Firestore Indexes

**File**: `firestore.indexes.json`

```json
{
  "indexes": [
    {
      "collectionGroup": "learning_setups",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "learning_curriculums",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "setupId", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "learning_progress",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "curriculumId", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "company_feedbacks",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "collectedAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "company_feedbacks",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "feedbackType", "order": "ASCENDING" },
        { "fieldPath": "collectedAt", "order": "DESCENDING" }
      ]
    }
  ]
}
```

---

## Data Migration Notes

### Differences from Relational Databases:

1. **No Foreign Keys**: Firestore uses document references instead
2. **No UNIQUE Constraints**: Implement uniqueness in application logic
3. **Nested Objects**: Use nested objects instead of JSONB
4. **Timestamps**: Use Firestore `Timestamp` type instead of `TIMESTAMP WITH TIME ZONE`
5. **Arrays**: Native array support (no need for PostgreSQL array syntax)

### Best Practices:

1. **Denormalization**: Store userId in all documents for security rules
2. **Composite Queries**: Create indexes for common query patterns
3. **Batch Writes**: Use batch operations for related writes
4. **Offline Support**: Firestore provides automatic offline caching
5. **Real-time Updates**: Can use `.onSnapshot()` for real-time progress tracking

---

## Deployment Steps

### 1. Deploy Security Rules
```bash
firebase deploy --only firestore:rules
```

### 2. Deploy Indexes
```bash
firebase deploy --only firestore:indexes
```

### 3. Verify in Firebase Console
- Check Collections are accessible
- Test Security Rules
- Verify Indexes are built

---

**Schema Version**: 1.0  
**Last Updated**: 2025-11-26  
**Compatible with**: Firebase SDK v10+
