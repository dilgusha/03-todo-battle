export const PRIORITY_XP = {
    low: 10,
    medium: 20,
    high: 30
};
export function calculateBaseXp(priority) {
    return PRIORITY_XP[priority];
}
export function applyStreakBonus(baseXp, streak) {
    if (streak >= 30)
        return baseXp * 3;
    if (streak >= 14)
        return baseXp * 2;
    if (streak >= 7)
        return Math.floor(baseXp * 1.5);
    return baseXp;
}
export function xpForNextLevel(level) {
    if (level === 1)
        return 100;
    if (level === 2)
        return 250;
    if (level === 3)
        return 500;
    if (level === 4)
        return 1000;
    return Math.floor(1000 * Math.pow(1.5, level - 4));
}
export function checkLevelUp(user) {
    let { level, currentXP } = user;
    let leveled = false;
    while (currentXP >= xpForNextLevel(level)) {
        currentXP -= xpForNextLevel(level);
        level++;
        leveled = true;
    }
    return {
        leveled,
        newLevel: level,
        leftoverXp: currentXP
    };
}
