import { Router } from "express";
import { supabase } from "../data/supabase";

const router = Router()

router.get("/", async(req, res) => {
 const{data, error} = await supabase.from("quests").select("*");
 if(error) throw new Error(`Failed to fetch quests: ${error.message}`);
 res.json(data);
})

router.post("/", async(req, res) => {
 const {title} = req.body;
 if(typeof title !== "string" || !title.trim()) {
  return res.status(400).json({error: "Title is required"})
 }

 const {data, error} = await supabase
  .from("quests")
  .insert({title: title.trim()})
  .select()
  .single();

  if(error) throw new Error(`Failed to create quest: ${error.message}`);

 return res.status(201).json(data);
})

export default router;