import requests
from bs4 import BeautifulSoup
page = 1
headers = {
    "User-Agent": "Mozilla/5.0"
}
all_reviews = []
while True:
    # URL=f"https://apps.shopify.com/shopvid-shoppable-videos/reviews?page={page}"
    URL=f"https://apps.shopify.com/glow-videos/reviews?page={page}"
    print("URL ",URL)
    res = requests.get(url=URL,headers=headers)
    soupe = BeautifulSoup(res.text,features="html.parser")
    # print("Html ",soupe)
    review = soupe.select('div[data-merchant-review]')
    print("Len ",len(review))
    if len(review)==0:    
        break
    for r in review:
        name = r.select_one("span[title]").get_text(strip=True)
        comment = r.select_one("p.tw-break-words").get_text(strip=True)
        review_count = r.select_one("div[aria-label]").get("aria-label").split()[0]
        all_reviews.append([name,review_count,comment])
    
    page=page+1
print("All review ", all_reviews)