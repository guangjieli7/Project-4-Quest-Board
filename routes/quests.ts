import { Router } from "express";
import { supabase } from "../data/supabase.js";

const router = Router()

router.get("/", async(req, res) => {
 const status = req.query.status;
 let query = supabase
  .from("quests")
  .select("*");
 
 if(status !== undefined){
  if(typeof status !== "string" || !status.trim()){
   return res.status(400).json({error: "Status must be a non-empty string"})
  }
  query = query.eq("status", status.trim())
 }

 const{data, error} = await query

 if(error) throw new Error(`Failed to fetch quests: ${error.message}`);

 return res.json(data);
})

router.get("/:id", async (req, res) => {
 const {data, error} = await supabase
  .from("quests")
  .select('*')
  .eq("id", req.params.id)
  .maybeSingle();

 if(error) throw new Error(`Failed to fetch quest: ${error.message}`);
 if(!data) return res.status(404).json({error: "Quest not found"});

 return res.json(data);
})

router.post("/", async(req, res) => {
 const {title, status, reward, difficulty} = req.body ?? {};
 if(typeof title !== "string" || !title.trim() ||
  typeof status !== "string" || !status.trim() ||
  typeof reward !== "string" || !reward.trim() ||
  typeof difficulty !== "string" || !difficulty.trim()){
  return res.status(400).json({error: "Title, status, reward, and difficulty are required strings"});
 }

 const {data, error} = await supabase
  .from("quests")
  .insert({title: title.trim(), status: status.trim(), reward: reward.trim(), difficulty: difficulty.trim()})
  .select()
  .single();

 if(error) throw new Error(`Failed to create quest: ${error.message}`);

 return res.status(201).json(data);
})

router.patch("/:id", async(req, res) => {
 const {title, status, reward, difficulty} = req.body ?? {};
 let changes: { title?: string; status?: string; reward?: string; difficulty?: string } = {}
 if(title !== undefined){
  if(typeof title !== "string" || !title.trim()){
   return res.status(400).json({error: "Title must be a non-empty string"})
  }
  changes.title = title.trim();
 }
 if(status !== undefined){
  if(typeof status !== "string" || !status.trim()){
   return res.status(400).json({error: "Status must be a non-empty string"})
  }
  changes.status = status.trim();
 }
 if(reward !== undefined){
  if(typeof reward !== "string" || !reward.trim()){
   return res.status(400).json({error: "Reward must be a non-empty string"})
  }
  changes.reward = reward.trim();
 }
 if(difficulty !== undefined){
  if(typeof difficulty !== "string" || !difficulty.trim()){
   return res.status(400).json({error: "Difficulty must be a non-empty string"})
  }
  changes.difficulty = difficulty.trim();
 }
 if (Object.keys(changes).length === 0) {
  return res.status(400).json({error: "At least one field is required"});
}

 const {data, error} = await supabase
 .from("quests")
 .update(changes)
 .eq("id", req.params.id)
 .select()
 .maybeSingle();

 if(error) throw new Error(`Failed to update quest: ${error.message}`);
 if(!data) return res.status(404).json({error: "Quest not found"});

 return res.json(data)
})

router.delete("/:id", async (req, res) => {
 const{data, error} = await supabase
  .from("quests")
  .delete()
  .eq("id", req.params.id)
  .select("id")
  .maybeSingle();
  
  if(error) throw new Error(`Failed to delete quest: ${error.message}`);
  if(!data) return res.status(404).json({error: "Quest not found"});

  return res.json({message: "Quest deleted", id: data.id})
})

export default router;