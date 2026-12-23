export function notFound(req, res){
 return res.status(404).json({error: `No route for ${req.method} at ${req.originalUrl}`})
}

export function errorHandler(err, req, res, next){
 if(err.type === "entity.parse.failed"){
  return res.status(400).json({error: "Request body is not valid JSON"})
 }
 console.error("Error:", err.message);
 return res.status(500).json({error: "Server error"})
}