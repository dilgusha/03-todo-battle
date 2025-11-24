# 📚 Todo Battle - Əlavə Resurslar və Kömək

## Xüsusi Texnologiyalar və Konseptlər

### 1. Gamification System

- **XP (Experience Points)** - Hər task üçün xal
- **Level System** - XP-yə əsasən level hesablama
- **Achievements/Badges** - Milestone nailiyyətləri
- **Progress Tracking** - Statistika və inkişaf

### 2. Game Mechanics

- **Difficulty-based XP** - Easy: 10, Medium: 20, Hard: 30
- **Level Formula** - `level = Math.floor(totalXP / 100) + 1`
- **Streak Tracking** - Ardıcıl gün izləmə

## 🔗 Faydalı Linklər

### Gamification Resources

- [Gamification Guide](https://www.gamify.com/what-is-gamification) - Oyunlaşdırma nədir
- [XP Systems](https://gamedev.stackexchange.com/questions/13355/how-do-rpgs-calculate-xp) - XP hesablama
- [Achievement Design](https://www.gamedeveloper.com/design/designing-achievements) - Badge dizaynı

### Math & Formulas

- [Math.floor()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor)
- [Level Progression](https://gamebalanceconcepts.wordpress.com/2010/07/28/level-3-progression-and-balance/)

### Date Handling

- [JavaScript Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [Date Comparison](https://www.w3schools.com/js/js_date_methods.asp)

## 💡 İpuçları və Best Practices

### Backend - XP System

```typescript
interface Task {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  xp: number;
  completed: boolean;
}

// XP hesablama
const XP_VALUES = {
  easy: 10,
  medium: 20,
  hard: 30,
};

const task = {
  difficulty: "medium",
  xp: XP_VALUES.medium,
};
```

### Backend - Level Calculation

```typescript
interface UserStats {
  totalXP: number;
  level: number;
  tasksCompleted: number;
}

function calculateLevel(totalXP: number): number {
  return Math.floor(totalXP / 100) + 1;
}
```

### Backend - Achievement System

```typescript
interface Achievement {
  id: string;
  name: string;
  description: string;
  condition: (stats: UserStats) => boolean;
  unlocked: boolean;
}

const achievements: Achievement[] = [
  {
    id: "first-task",
    name: "İlk Addım",
    description: "İlk taskı tamamla",
    condition: (stats) => stats.tasksCompleted >= 1,
    unlocked: false,
  },
  {
    id: "level-5",
    name: "Yüksəliş",
    description: "5-ci levelə çat",
    condition: (stats) => stats.level >= 5,
    unlocked: false,
  },
];
```

### Frontend - Progress Bar

```javascript
// XP progress to next level
const currentLevelXP = (level - 1) * 100;
const nextLevelXP = level * 100;
const progress = ((totalXP - currentLevelXP) / 100) * 100;
```

## ❓ Tez-tez Verilən Suallar

**S: Level formula necə işləyir?**  
C: `Math.floor(totalXP / 100) + 1` - Hər 100 XP = 1 level. Məsələn: 250 XP = Level 3.

**S: Task complete edəndə nə baş verir?**  
C: 1) XP əlavə olunur, 2) Level yenidən hesablanır, 3) Achievement-lər yoxlanılır.

**S: Streak necə hesablanır?**  
C: Hər gün ən azı 1 task tamamlamaq. Date comparison ilə ardıcıl günləri say.

**S: Achievement necə unlock edir?**  
C: Hər action-dan sonra bütün achievement condition-ları yoxlayın, true olanları unlock edin.

## 🎯 Çətinlik Səviyyələri

### Asan (Başlamaq üçün)

- ✅ Todo CRUD (Create, Read, Update, Delete)
- ✅ Difficulty seçimi (easy/medium/hard)
- ✅ XP əlavə etmək
- ✅ Sadə XP göstərmək

### Orta

- ⭐ Level hesablama
- ⭐ Progress bar
- ⭐ Achievement system (3-5 achievement)
- ⭐ Stats dashboard

### Çətin (Bonus)

- 🔥 Streak tracking (daily streaks)
- 🔥 Leaderboard (multiple users)
- 🔥 Custom XP formulas
- 🔥 Animated level-up effect
- 🔥 Category-based achievements

## 📖 Tövsiyə olunan addımlar

1. Types - Task, UserStats, Achievement
2. Storage - tasks Map, userStats object, achievements array
3. Validators - create task, complete task
4. Controllers - CRUD operations, stats calculation
5. XP logic - difficulty-based points
6. Level calculation function
7. Achievement checking function
8. Routes - tasks + stats endpoints
9. Frontend - task list + stats panel
10. CSS - gamification UI (progress bars, badges)

Uğurlar! 🎮
