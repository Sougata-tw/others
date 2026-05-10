export async function POST(req: Request) {
    const { products, month } = await req.json();
  
    const m = month.toLowerCase();
  
    const valentine = [
      "chocolate",
      "gift",
      "rose",
      "flower",
      "perfume",
      "teddy",
      "card",
      "ring",
      "jewelry",
      "cake"
    ];
  
    const winter = ["jacket", "heater", "sweater"];
    const summer = ["sunscreen", "fan", "cooler"];
    const rainy = ["umbrella", "raincoat"];
  
    const stock_more: string[] = [];
    const stock_less: string[] = [];
    const normal: string[] = [];
  
    products.forEach((p: string) => {
      const item = p.toLowerCase();
  
      // ❤️ Valentine's special (Feb)
      if (m === "february" && valentine.some(v => item.includes(v))) {
        stock_more.push(p);
      }
  
      // seasonal logic
      else if (["december","january"].includes(m) && winter.some(w => item.includes(w))) {
        stock_more.push(p);
      }
  
      else if (["april","may","june"].includes(m) && summer.some(s => item.includes(s))) {
        stock_more.push(p);
      }
  
      else if (["july","august"].includes(m) && rainy.some(r => item.includes(r))) {
        stock_more.push(p);
      }
  
      else {
        normal.push(p);
      }
    });
  
    return Response.json({
      stock_more,
      stock_less,
      normal,
      reason: `Recommendations based on seasonal + festival demand for ${month}`
    });
  }
  