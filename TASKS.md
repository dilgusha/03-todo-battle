# Tapşırıqlar - Todo Battle

## 📋 Əsas Tapşırıqlar

### 1. TypeScript Types ✅

```typescript
export interface Todo {
  id: string;
  userId: string;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high";
  isCompleted: boolean;
  xpReward: number;
  createdAt: Date;
  completedAt?: Date;
}

export interface User {
  id: string;
  name: string;
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  totalXP: number;
  completedTodos: number;
  streak: number;
  lastCompletedDate?: Date;
  achievements: string[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (user: User) => boolean;
}
```

---

### 2. XP Hesablama Mənt iqi ✅

**Priority-yə görə XP:**

- Low priority: 10 XP
- Medium priority: 20 XP
- High priority: 30 XP

**Streak bonus:**

- 7 gün streak: +50% XP
- 14 gün streak: +100% XP
- 30 gün streak: +200% XP

**Səviyyə sistemi:**

```
Level 1: 0 XP
Level 2: 100 XP
Level 3: 250 XP
Level 4: 500 XP
Level 5: 1000 XP
```

---

### 3. Controllers ✅

- `getTodos` - İstifadəçinin todo-larını qaytarır
- `createTodo` - Yeni todo yaradır
- `completeTodo` - Todo-nu tamamlayır və XP əlavə edir
- `deleteTodo` - Todo silir
- `getUserProfile` - İstifadəçi profilini qaytarır
- `getAchievements` - Açılmış achievement-ləri qaytarır

---

### 4. Achievement Sistemi ✅

Minimum 5 achievement yaradın:

1. **First Steps** - İlk todo yaratdın
2. **Beginner** - 10 todo tamamladın
3. **Week Warrior** - 7 günlük streak
4. **Level 5 Hero** - 5-ci səviyyəyə çatdın
5. **Perfectionist** - Bütün high priority todo-ları tamamladın

---

### 5. Streak Hesablama ✅

Hər gün ən azı 1 todo tamamlayırsa streak davam edir.  
24 saat heç bir todo tamamlanmayıbsa streak 0-a sıfırlanır.

---

### 6. Frontend Komponentləri ✅

1. **User Card** - Level, XP, streak göstərir
2. **Todo List** - Bütün todo-lar
3. **Create Form** - Yeni todo əlavə et
4. **Achievement Gallery** - Açılmış/kilid lənmiş achievement-lər
5. **Progress Bar** - Növbəti səviyyəyə qədər progress

---

## 🚀 Əlavə Tapşırıqlar

### 7. Daily Quest ⭐

Hər gün yeni random quest

### 8. Boss Battle ⭐⭐

10 todo topla və "boss"-u məğlub et

### 9. Inventory System ⭐⭐⭐

XP ilə item al, item-lər bonus verir

---

## ✅ Yoxlama
r
- [ ] XP düzgün hesablan
- [ ] Todo CRUD işləyiır
- [ ] Səviyyə yüksəlmə işləyir
- [ ] Streak düzgün sayılır
- [ ] Achievement-lər açılır
- [ ] Progress bar düzgün
