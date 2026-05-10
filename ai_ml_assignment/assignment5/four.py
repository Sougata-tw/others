import json
d1={
    "Kolkata":"15 millions",
    "Delhi":"21.752 millions",
    "Mumbai":"21.6 millions"
}
with open("four.json","w") as f:
    json.dump(d1,f,indent=2)
