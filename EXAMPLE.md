# API Nümunələri - Todo Battle

## Base URL: `http://localhost:3002/api`

---

## 👤 İstifadəçi Profili

### GET /api/user/:id

```json
{
  "id": "user-1",
  "name": "Mirza",
  "level": 5,
  "currentXP": 320,
  "xpToNextLevel": 1000,
  "totalXP": 1820,
  "completedTodos": 42,
  "streak": 7,
  "achievements": ["first-steps", "week-warrior"]
}
```

---

## ✅ Todo Yaratmaq

### POST /api/todos

```json
{
  "userId": "user-1",
  "title": "Backend dərsini başa vur",
  "description": "Express routing bölməsini oxu",
  "priority": "high"
}
```

**Response:**

```json
{
  "id": "todo-1",
  "title": "Backend dərsini başa vur",
  "priority": "high",
  "xpReward": 30,
  "isCompleted": false,
  "createdAt": "2024-01-15T10:00:00.000Z"
}
```

---

## ✔️ Todo Tamamlamaq

### POST /api/todos/:id/complete

**Response:**

```json
{
  "todo": {
    "id": "todo-1",
    "isCompleted": true,
    "completedAt": "2024-01-15T12:00:00.000Z"
  },
  "rewards": {
    "xpEarned": 30,
    "bonusXP": 15,
    "totalXP": 45,
    "levelUp": false,
    "newStreak": 8
  },
  "newAchievements": ["level-5-hero"]
}
```

---

## 🏆 Achievement-lər

### GET /api/achievements

```json
{
  "unlocked": [
    {
      "id": "first-steps",
      "name": "İlk Addımlar",
      "description": "İlk todo yaratdın",
      "icon": "🎯",
      "unlockedAt": "2024-01-10T10:00:00.000Z"
    }
  ],
  "locked": [
    {
      "id": "master",
      "name": "Master",
      "description": "100 todo tamamla",
      "icon": "👑",
      "progress": "42/100"
    }
  ]
}
```

---

## 💡 Frontend Kod

```javascript
async function completeTodo(todoId) {
  const res = await fetch(`/api/todos/${todoId}/complete`, {
    method: "POST",
  });

  const data = await res.json();

  // XP animasiyası göstər
  showXPAnimation(data.rewards.totalXP);

  // Level up check
  if (data.rewards.levelUp) {
    showLevelUpModal();
  }

  // Achievement unlock
  if (data.newAchievements.length > 0) {
    showAchievementUnlock(data.newAchievements);
  }
}
```

Uğurlar! ⚔️
