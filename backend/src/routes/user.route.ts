import express from "express";
import {
    getAllUsers,
    userProfile,
    create,
    update,
    deleteu,
    search,
    getUserAchievements,
    getDailyQuestC

} from "../controllers/user.controller";

const router = express.Router();

router.get("/", getAllUsers);
router.get("/search/:query", search);
router.get("/:userId", userProfile);
router.post("/", create);
router.put("/:userId", update);
router.delete("/:userId", deleteu);
router.get("/:userId/achievements", getUserAchievements);
router.get("/:userId/daily-quest", getDailyQuestC);



export default router;
