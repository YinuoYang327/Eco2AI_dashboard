export default async function handler(req, res) {
    const API_KEY = process.env.JSONBIN_API_KEY;
    const BIN_ID = process.env.JSONBIN_BIN_ID;
  
    if (!API_KEY || !BIN_ID) {
      return res.status(500).json({ error: "Missing JSONBin API key or BIN ID" });
    }
  
    try {
      const response = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        headers: {
          "X-Master-Key": API_KEY,
        },
      });
  
      if (!response.ok) {
        throw new Error(`Failed to fetch JSONBin: ${response.statusText}`);
      }
  
      const data = await response.json();
      res.status(200).json(data.record);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  